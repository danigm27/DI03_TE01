import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Article } from '../interfaces/interfaces';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class NoticiasRestService {

  private apiKey = environment.newsApiKey;
  private urlBase = 'https://newsapi.org/v2';

  constructor(private http: HttpClient) { }

  //Para España no hay, pongo USA como default
  getNoticiasPorCategoria(category: string, country: string = 'us'): Observable<{ articles: Article[] }> {
    const url = `${this.urlBase}/top-headlines?country=${country}&category=${category}&apiKey=${this.apiKey}`;
    return this.http.get<{ articles: Article[] }>(url);
  }

}





