import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  private apiUrl = 'https://deep-translate1.p.rapidapi.com/language/translate/v2';
  private apiKey = '52c8b8377cmshe65eab4c4782174p1480c7jsn57e3c5fab6b5';
  private apiHost = 'deep-translate1.p.rapidapi.com';

  constructor(private http: HttpClient) { }

  translate(text: string, source: string = 'en', target: string = 'es'): Observable<any> {
    const headers = new HttpHeaders({
      'x-rapidapi-key': this.apiKey,
      'x-rapidapi-host': this.apiHost,
      'Content-Type': 'application/json'
    });

    const body = {
      q: text,
      source: source,
      target: target
    };

    return this.http.post<any>(this.apiUrl, body, {
      headers: headers
    });
  }
}
