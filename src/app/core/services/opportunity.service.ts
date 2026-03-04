import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Opportunity, ApiResponse, OpportunityStatus, OpportunityStage } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class OpportunityService {
  private apiUrl = 'http://localhost:8080/api/opportunities';

  constructor(private http: HttpClient) {}

  getOpportunities(page = 0, size = 10, sortBy = 'id', sortDir = 'DESC'): Observable<ApiResponse<Opportunity[]>> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString())
      .set('sortBy', sortBy)
      .set('sortDir', sortDir);

    return this.http.get<ApiResponse<Opportunity[]>>(this.apiUrl, { params });
  }

  getOpportunity(id: number): Observable<ApiResponse<Opportunity>> {
    return this.http.get<ApiResponse<Opportunity>>(`${this.apiUrl}/${id}`);
  }

  createOpportunity(opportunity: Partial<Opportunity>): Observable<ApiResponse<Opportunity>> {
    return this.http.post<ApiResponse<Opportunity>>(this.apiUrl, opportunity);
  }

  updateOpportunity(id: number, opportunity: Partial<Opportunity>): Observable<ApiResponse<Opportunity>> {
    return this.http.put<ApiResponse<Opportunity>>(`${this.apiUrl}/${id}`, opportunity);
  }

  deleteOpportunity(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/${id}`);
  }

  filterOpportunities(
    status?: OpportunityStatus,
    stage?: OpportunityStage,
    customerId?: number,
    page = 0,
    size = 10
  ): Observable<ApiResponse<Opportunity[]>> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());

    if (status) params = params.set('status', status);
    if (stage) params = params.set('stage', stage);
    if (customerId) params = params.set('customerId', customerId.toString());

    return this.http.get<ApiResponse<Opportunity[]>>(`${this.apiUrl}/filter`, { params });
  }

  getOpportunitiesByCustomer(customerId: number): Observable<ApiResponse<Opportunity[]>> {
    return this.http.get<ApiResponse<Opportunity[]>>(`${this.apiUrl}/customer/${customerId}`);
  }
}
