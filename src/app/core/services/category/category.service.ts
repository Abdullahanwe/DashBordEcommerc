import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ICategory {
  _id?: string;
  name: string;
  description?: string;
}

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  private baseUrl = 'http://localhost:3000/category';

  constructor(private http: HttpClient) {}

  getCategories(): Observable<ICategory[]> {
    return this.http.get<ICategory[]>(this.baseUrl);
  }

  createCategory(data: ICategory): Observable<ICategory> {
    return this.http.post<ICategory>(this.baseUrl, data);
  }

  updateCategory(id: string, data: ICategory): Observable<ICategory> {
    return this.http.put<ICategory>(`${this.baseUrl}/${id}`, data);
  }

  deleteCategory(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
