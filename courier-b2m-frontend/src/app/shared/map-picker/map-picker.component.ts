import {
  Component, ElementRef, EventEmitter, Input, OnDestroy, Output,
  ViewChild, AfterViewInit, PLATFORM_ID, Inject
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

export interface LatLngPoint {
  lat: number;
  lng: number;
}

@Component({
  selector: 'app-map-picker',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './map-picker.component.html',
  styleUrl: './map-picker.component.css'
})
export class MapPickerComponent implements AfterViewInit, OnDestroy {
  @Input() initialCenter: LatLngPoint = { lat: 36.8065, lng: 10.1815 }; // Tunis default
  @Input() pickup: LatLngPoint | null = null;
  @Input() dropoff: LatLngPoint | null = null;

  @Output() pickupChange = new EventEmitter<LatLngPoint>();
  @Output() dropoffChange = new EventEmitter<LatLngPoint>();

  @ViewChild('mapContainer', { static: true }) mapContainer!: ElementRef<HTMLDivElement>;

  activeMode: 'pickup' | 'dropoff' = 'pickup';

  private map: any;
  private pickupMarker: any;
  private dropoffMarker: any;
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  async ngAfterViewInit(): Promise<void> {
    if (!this.isBrowser) return;

    const L = await import('leaflet');

    // Fix default marker icon paths (common Leaflet + bundler issue)
    delete (L.Icon.Default.prototype as any)._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
      iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png'
    });

    this.map = L.map(this.mapContainer.nativeElement).setView(
      [this.initialCenter.lat, this.initialCenter.lng], 13
    );

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19
    }).addTo(this.map);

    if (this.pickup) {
      this.pickupMarker = L.marker([this.pickup.lat, this.pickup.lng], { draggable: true })
        .addTo(this.map).bindPopup('Pickup');
      this.pickupMarker.on('dragend', () => this.emitFromMarker('pickup'));
    }
    if (this.dropoff) {
      this.dropoffMarker = L.marker([this.dropoff.lat, this.dropoff.lng], { draggable: true })
        .addTo(this.map).bindPopup('Dropoff');
      this.dropoffMarker.on('dragend', () => this.emitFromMarker('dropoff'));
    }

    this.map.on('click', (e: any) => {
      const { lat, lng } = e.latlng;
      this.setPoint(this.activeMode, lat, lng, L);
    });
  }

  private setPoint(mode: 'pickup' | 'dropoff', lat: number, lng: number, L: any): void {
    if (mode === 'pickup') {
      if (this.pickupMarker) {
        this.pickupMarker.setLatLng([lat, lng]);
      } else {
        this.pickupMarker = L.marker([lat, lng], { draggable: true }).addTo(this.map).bindPopup('Pickup');
        this.pickupMarker.on('dragend', () => this.emitFromMarker('pickup'));
      }
      this.pickup = { lat, lng };
      this.pickupChange.emit(this.pickup);
    } else {
      if (this.dropoffMarker) {
        this.dropoffMarker.setLatLng([lat, lng]);
      } else {
        this.dropoffMarker = L.marker([lat, lng], { draggable: true }).addTo(this.map).bindPopup('Dropoff');
        this.dropoffMarker.on('dragend', () => this.emitFromMarker('dropoff'));
      }
      this.dropoff = { lat, lng };
      this.dropoffChange.emit(this.dropoff);
    }
  }

  private emitFromMarker(mode: 'pickup' | 'dropoff'): void {
    const marker = mode === 'pickup' ? this.pickupMarker : this.dropoffMarker;
    if (!marker) return;
    const { lat, lng } = marker.getLatLng();
    if (mode === 'pickup') {
      this.pickup = { lat, lng };
      this.pickupChange.emit(this.pickup);
    } else {
      this.dropoff = { lat, lng };
      this.dropoffChange.emit(this.dropoff);
    }
  }

  setMode(mode: 'pickup' | 'dropoff'): void {
    this.activeMode = mode;
  }

  ngOnDestroy(): void {
    if (this.map) {
      this.map.remove();
    }
  }
}
