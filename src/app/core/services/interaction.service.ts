import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Interaction, ApiResponse, InteractionType } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class InteractionService {
  private apiUrl = 'http://localhost:8080/api/interactions';

  constructor(private http: HttpClient) {}

  getInteractions(page = 0, size = 10): Observable<ApiResponse<Interaction[]>> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());

    return this.http.get<ApiResponse<Interaction[]>>(this.apiUrl, { params });
  }

  getInteraction(id: number): Observable<ApiResponse<Interaction>> {
    return this.http.get<ApiResponse<Interaction>>(`${this.apiUrl}/${id}`);
  }

  createInteraction(interaction: Partial<Interaction>): Observable<ApiResponse<Interaction>> {
    return this.http.post<ApiResponse<Interaction>>(this.apiUrl, interaction);
  }

  updateInteraction(id: number, interaction: Partial<Interaction>): Observable<ApiResponse<Interaction>> {
    return this.http.put<ApiResponse<Interaction>>(`${this.apiUrl}/${id}`, interaction);
  }

  deleteInteraction(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/${id}`);
  }

  getInteractionsByCustomer(customerId: number): Observable<ApiResponse<Interaction[]>> {
    return this.http.get<ApiResponse<Interaction[]>>(`${this.apiUrl}/customer/${customerId}`);
  }

  getRecentInteractions(limit = 10): Observable<ApiResponse<Interaction[]>> {
    const params = new HttpParams().set('limit', limit.toString());
    return this.http.get<ApiResponse<Interaction[]>>(`${this.apiUrl}/recent`, { params });
  }

  filterInteractions(
    type?: InteractionType,
    customerId?: number,
    startDate?: string,
    endDate?: string,
    page = 0,
    size = 10
  ): Observable<ApiResponse<Interaction[]>> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());

    if (type) params = params.set('type', type);
    if (customerId) params = params.set('customerId', customerId.toString());
    if (startDate) params = params.set('startDate', startDate);
    if (endDate) params = params.set('endDate', endDate);

    return this.http.get<ApiResponse<Interaction[]>>(`${this.apiUrl}/filter`, { params });
  }
}
