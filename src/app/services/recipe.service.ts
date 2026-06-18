import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Recipe {
  name: string;
  description: string;
  ingredients: string[];
  image: string;
  id: string;
  [key: string]: any;
}

export interface ApiResponse {
  results: Recipe[];
}

@Injectable({
  providedIn: 'root'
})
export class RecipeService {
  private apiUrl = 'https://low-carb-recipes.p.rapidapi.com/search';
  private apiKey = '52c8b8377cmshe65eab4c4782174p1480c7jsn57e3c5fab6b5';
  private apiHost = 'low-carb-recipes.p.rapidapi.com';

  constructor(private http: HttpClient) { }

  searchRecipes(name: string): Observable<any> {
    const headers = new HttpHeaders({
      'x-rapidapi-key': this.apiKey,
      'x-rapidapi-host': this.apiHost,
      'Content-Type': 'application/json'
    });

    const params = {
      name: name,
      limit: '10'
    };

    return this.http.get<any>(this.apiUrl, {
      headers: headers,
      params: params
    });
  }
}
