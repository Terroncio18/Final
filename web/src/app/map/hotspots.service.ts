import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, type Params } from '@angular/router';
import { filter } from 'rxjs';
import type { FeatureCollection, Point } from 'geojson';
import { HOTSPOTS_URL } from './map.config';
import { MapService } from './map.service';
import { StudyArea } from './study-area';
import {
  addDays,
  defaultRange,
  hasDates,
  paramsFor,
  rangeFrom,
  sameRange,
  spanOf,
  usableRange,
  type Range,
} from './hotspot-range';
import { Latest } from '../simulation/latest';

@Injectable({ providedIn: 'root' })
export class HotspotsService {
  private readonly maps = inject(MapService);
  private readonly router = inject(Router);
  private readonly area = inject(StudyArea);

  private readonly navigated = toSignal(
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)),
    { initialValue: null },
  );

  public readonly loading = signal(false);
  public readonly failed = signal(false);
  public readonly missingKey = signal(false);
  /** Some of the FIRMS queries for this range failed: there may be fires that are not shown. */
  public readonly partial = signal(false);
  public readonly missing = signal<string | null>(null);
  /** FIRMS did not answer and these are the last detections that could be read. */
  public readonly stale = signal(false);
  public readonly fetchedAt = signal<string | null>(null);
  public readonly earliest = signal<string | null>(null);

  private readonly insideStudyArea = signal<FeatureCollection<Point> | null>(null);
  private readonly latest = new Latest();

  private readonly params = computed(() => {
    this.navigated();
    return this.router.parseUrl(this.router.url).queryParams;
  });

  public readonly range = computed<Range>(() => rangeFrom(this.params()), { equal: sameRange });

  /** The address carried dates that could not be used, and they were dropped from the bar. */
  public readonly droppedDates = signal(false);

  public readonly countInScope = computed(
    () =>
      this.insideStudyArea()?.features.filter(
        (feature) => feature.properties?.['scope'] === this.maps.scope(),
      ).length ?? 0,
  );

  public constructor() {
    effect(() => this.dropUnusableDates(this.params()));
    effect(() => this.load(this.range()));
    effect(() => this.maps.setHotspotDensity(this.countInScope()));
  }

  public choose(range: Range): void {
    this.droppedDates.set(false);
    void this.router.navigate([], {
      queryParams: paramsFor(range),
      queryParamsHandling: 'merge',
    });
  }

  public reset(): void {
    this.choose(defaultRange());
  }

  // Choosing the same range again cannot ask for a failed read a second time: the range comes from
  // the URL and an equal range leaves the effect without anything to react to.
  public retry(): void {
    this.load(this.range());
  }

  // An address with an impossible range falls back to today: leaving its dates in the bar would
  // promise something the screen is not showing. Replacing the entry keeps the back button whole.
  private dropUnusableDates(params: Params): void {
    if (!hasDates(params) || usableRange(params)) return;
    this.droppedDates.set(true);
    void this.router.navigate([], {
      queryParams: { des: null, fins: null },
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }

  private stampPositionInRange(collection: FeatureCollection, range: Range): void {
    const start = Date.parse(range.from + 'T00:00:00Z');
    const end = Date.parse(addDays(range.to, 1) + 'T00:00:00Z');
    for (const feature of collection.features) {
      const properties = feature.properties;
      if (!properties) continue;
      const seen = Date.parse(String(properties['observedAt']));
      if (Number.isNaN(seen)) continue;
      properties['when'] = Math.min(Math.max((seen - start) / (end - start), 0), 1);
    }
  }

  private load(range: Range): void {
    const request = this.latest.begin();
    this.loading.set(true);
    this.failed.set(false);
    this.missingKey.set(false);
    this.partial.set(false);
    this.missing.set(null);
    this.stale.set(false);
    this.fetchedAt.set(null);

    const url = `${HOTSPOTS_URL}?from=${range.from}&to=${range.to}`;

    fetch(url)
      .then(async (response) => {
        if (!response.ok) {
          const body = (await response.json().catch(() => null)) as { reason?: string } | null;
          throw new HotspotFetchError(`${response.status} ${response.statusText}`, body?.reason);
        }
        const earliest = response.headers.get('x-earliest');
        // Absent unless some query of this range failed; x-stale says «old», this says «not whole».
        const partial = response.headers.get('x-partial') === 'true';
        const missing = response.headers.get('x-missing');
        const stale = response.headers.get('x-stale') === 'true';
        const fetchedAt = response.headers.get('x-fetched-at');
        const collection = (await response.json()) as FeatureCollection<Point>;
        return { earliest, partial, missing, stale, fetchedAt, collection };
      })
      .then(async ({ earliest, partial, missing, stale, fetchedAt, collection }) => {
        if (!this.latest.owns(request)) return;
        if (earliest) this.earliest.set(earliest);
        this.partial.set(partial);
        this.missing.set(missing);
        this.stale.set(stale);
        this.fetchedAt.set(fetchedAt);

        const features = await this.area.inside(collection.features);
        if (!this.latest.owns(request)) return;

        const kept: FeatureCollection<Point> = {
          type: 'FeatureCollection',
          features: [...features],
        };

        const colourByDate = spanOf(range) > 1;
        if (colourByDate) this.stampPositionInRange(kept, range);

        this.insideStudyArea.set(kept);
        this.maps.setHotspots(kept);
        this.maps.setHotspotColourBy(colourByDate ? 'date' : 'power');
        this.loading.set(false);
      })
      .catch((error: Error) => {
        if (!this.latest.owns(request)) return;
        console.error('[hotspots]', error);
        this.failed.set(true);
        this.missingKey.set(error instanceof HotspotFetchError && error.reason === 'missing-key');
        this.loading.set(false);
      });
  }
}

class HotspotFetchError extends Error {
  public constructor(
    message: string,
    public readonly reason?: string,
  ) {
    super(message);
  }
}
