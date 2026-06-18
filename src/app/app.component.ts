import { Component } from '@angular/core';
import { RecipeService, Recipe } from './services/recipe.service';
import { TranslationService } from './services/translation.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  searchTerm: string = '';
  recipes: Recipe[] = [];
  loading: boolean = false;
  error: string = '';
  selectedRecipe: Recipe | null = null;
  translatedDescription: string | null = null;
  translationLoading: boolean = false;

  constructor(
    private recipeService: RecipeService,
    private translationService: TranslationService
  ) { }

  searchRecipes(): void {
    if (!this.searchTerm.trim()) {
      this.error = 'Por favor ingresa un término de búsqueda';
      return;
    }

    this.loading = true;
    this.error = '';
    this.recipes = [];
    this.selectedRecipe = null;

    this.recipeService.searchRecipes(this.searchTerm).subscribe({
      next: (response) => {
        this.recipes = Array.isArray(response) ? response : (response.results || []);
        if (this.recipes.length === 0) {
          this.error = 'No se encontraron recetas para tu búsqueda.';
        }
        this.loading = false;
      },
      error: (err) => {
        console.error('Error al buscar recetas:', err);
        this.error = 'Error al buscar recetas. Por favor intenta de nuevo.';
        this.loading = false;
      }
    });
  }

  showDetails(recipe: Recipe): void {
    this.selectedRecipe = recipe;
  }

  closeDetails(): void {
    this.selectedRecipe = null;
    this.translatedDescription = null;
    this.translationLoading = false;
  }

  translateDescription(): void {
    if (!this.selectedRecipe || !this.selectedRecipe.description) {
      return;
    }

    this.translationLoading = true;

    this.translationService.translate(this.selectedRecipe.description).subscribe({
      next: (response) => {
        
        // La API devuelve: data.translations.translatedText = Array[string]
        const translatedArray = response?.data?.translations?.translatedText;
        
        if (Array.isArray(translatedArray) && translatedArray.length > 0) {
          this.translatedDescription = translatedArray[0];
        } else {
          this.translatedDescription = 'No se pudo obtener la traducción';
        }
        
        this.translationLoading = false;
      },
      error: (err) => {
        console.error('Error al traducir:', err);
        this.translatedDescription = 'Error al traducir: ' + (err?.error?.message || err?.message || 'Error desconocido');
        this.translationLoading = false;
      }
    });
  }

  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      this.searchRecipes();
    }
  }

  getRecipeKeys(recipe: Recipe): string[] {
    return Object.keys(recipe).filter(key => 
      !['name', 'description', 'ingredients', 'image', 'id'].includes(key)
    );
  }

  getIngredientName(ingredient: any): string {
    if (typeof ingredient === 'string') {
      return ingredient;
    }
    if (typeof ingredient === 'object' && ingredient !== null) {
      return ingredient.name || ingredient.title || ingredient.id || JSON.stringify(ingredient);
    }
    return String(ingredient);
  }
}
