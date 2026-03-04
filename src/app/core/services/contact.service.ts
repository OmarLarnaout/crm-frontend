import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Contact, ApiResponse } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private apiUrl = 'http://localhost:8080/api/contacts';

  constructor(private http: HttpClient) {}

  getContacts(page = 0, size = 10): Observable<ApiResponse<Contact[]>> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());

    return this.http.get<ApiResponse<Contact[]>>(this.apiUrl, { params });
  }

  getContact(id: number): Observable<ApiResponse<Contact>> {
    return this.http.get<ApiResponse<Contact>>(`${this.apiUrl}/${id}`);
  }

  createContact(contact: Partial<Contact>): Observable<ApiResponse<Contact>> {
    return this.http.post<ApiResponse<Contact>>(this.apiUrl, contact);
  }

  updateContact(id: number, contact: Partial<Contact>): Observable<ApiResponse<Contact>> {
    return this.http.put<ApiResponse<Contact>>(`${this.apiUrl}/${id}`, contact);
  }

  deleteContact(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/${id}`);
  }

  getContactsByCustomer(customerId: number): Observable<ApiResponse<Contact[]>> {
    return this.http.get<ApiResponse<Contact[]>>(`${this.apiUrl}/customer/${customerId}`);
  }

  setPrimaryContact(id: number, customerId: number): Observable<ApiResponse<Contact>> {
    return this.http.patch<ApiResponse<Contact>>(`${this.apiUrl}/${id}/set-primary`, { customerId });
  }

  searchContacts(query: string, page = 0, size = 10): Observable<ApiResponse<Contact[]>> {
    const params = new HttpParams()
      .set('query', query)
      .set('page', page.toString())
      .set('size', size.toString());

    return this.http.get<ApiResponse<Contact[]>>(`${this.apiUrl}/search`, { params });
  }
}
