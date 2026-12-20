import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CourierLocation, UpdateLocationRequest } from '../models/courier-location.model';

const API_URL = '/api/locations';

@Injectable({ providedIn: 'root' })
export class CourierLocationService {
  constructor(private http: HttpClient) {}

  updateLocation(request: UpdateLocationRequest): Observable<CourierLocation> {
    return this.http.post<CourierLocation>(`${API_URL}/update`, request);
  }

  getCourierLocationHistory(courierId: number): Observable<CourierLocation[]> {
    return this.http.get<CourierLocation[]>(`${API_URL}/courier/${courierId}`);
  }

  getLatestLocation(courierId: number): Observable<CourierLocation> {
    return this.http.get<CourierLocation>(`${API_URL}/courier/${courierId}/latest`);
  }

  getRecentLocations(courierId: number, limit: number = 10): Observable<CourierLocation[]> {
    return this.http.get<CourierLocation[]>(`${API_URL}/courier/${courierId}/recent?limit=${limit}`);
  }

  watchCourierLocation(courierId: number): void {
    if ('geolocation' in navigator) {
      navigator.geolocation.watchPosition(
        (position) => {
          const request: UpdateLocationRequest = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy
          };
          this.updateLocation(request).subscribe();
        },
        (error) => console.error('Error watching location:', error)
      );
    }
  }
}
