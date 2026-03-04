import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Customer, ApiResponse, CustomerStatus, CustomerType } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  private apiUrl = 'http://localhost:8080/api/customers';

  constructor(private http: HttpClient) {}

  getCustomers(page = 0, size = 10, sortBy = 'id', sortDir = 'DESC'): Observable<ApiResponse<Customer[]>> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString())
      .set('sortBy', sortBy)
      .set('sortDir', sortDir);

    return this.http.get<ApiResponse<Customer[]>>(this.apiUrl, { params });
  }

  getCustomer(id: number): Observable<ApiResponse<Customer>> {
    return this.http.get<ApiResponse<Customer>>(`${this.apiUrl}/${id}`);
  }

  createCustomer(customer: Partial<Customer>): Observable<ApiResponse<Customer>> {
    return this.http.post<ApiResponse<Customer>>(this.apiUrl, customer);
  }

  updateCustomer(id: number, customer: Partial<Customer>): Observable<ApiResponse<Customer>> {
    return this.http.put<ApiResponse<Customer>>(`${this.apiUrl}/${id}`, customer);
  }

  deleteCustomer(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/${id}`);
  }

  searchCustomers(query: string, page = 0, size = 10): Observable<ApiResponse<Customer[]>> {
    const params = new HttpParams()
      .set('query', query)
      .set('page', page.toString())
      .set('size', size.toString());

    return this.http.get<ApiResponse<Customer[]>>(`${this.apiUrl}/search`, { params });
  }

  filterCustomers(
    status?: CustomerStatus,
    type?: CustomerType,
    assignedToId?: number,
    search?: string,
    page = 0,
    size = 10
  ): Observable<ApiResponse<Customer[]>> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());

    if (status) params = params.set('status', status);
    if (type) params = params.set('type', type);
    if (assignedToId) params = params.set('assignedToId', assignedToId.toString());
    if (search) params = params.set('search', search);

    return this.http.get<ApiResponse<Customer[]>>(`${this.apiUrl}/filter`, { params });
  }
}
