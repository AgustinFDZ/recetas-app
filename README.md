# Recipe Search App - Angular

## Descripción
Aplicación web desarrollada con **Angular** que permite buscar recetas bajas en carbohidratos utilizando la **API de RapidAPI** (dfskGT).

## Características

✅ **Búsqueda de recetas** - Busca recetas por nombre usando el parámetro `name`  
✅ **Tabla de resultados** - Muestra todos los resultados en una tabla responsiva  
✅ **Información detallada** - Nombre, descripción, ingredientes, imagen y más  
✅ **Modal de detalles** - Ver información completa de cada receta  
✅ **Interfaz responsiva** - Funciona perfectamente en dispositivos móviles y escritorio  
✅ **Búsqueda con Enter** - Presiona Enter para buscar  

## Tecnologías utilizadas

- **Angular 17** - Framework principal
- **TypeScript** - Lenguaje de programación
- **HTML5** - Estructura
- **SCSS** - Estilos
- **HttpClientModule** - Consumo de APIs
- **FormsModule** - Formularios reactivos

## Estructura del proyecto

```
src/
├── app/
│   ├── services/
│   │   └── recipe.service.ts      # Servicio para consumir la API
│   ├── app.component.ts            # Componente principal
│   ├── app.component.html          # Template
│   ├── app.component.scss          # Estilos
│   └── app.module.ts               # Módulo principal
├── main.ts                         # Punto de entrada
├── index.html                      # HTML principal
└── styles.scss                     # Estilos globales
```

## Instalación y ejecución

### Requisitos
- Node.js 18+ 
- npm o yarn

### Pasos

1. **Instalar dependencias**
   ```bash
   npm install
   ```

2. **Ejecutar la aplicación en desarrollo**
   ```bash
   npm start
   ```
   La aplicación estará disponible en `http://localhost:4200`

3. **Compilar para producción**
   ```bash
   npm run build
   ```

## API utilizada

**Endpoint:** `https://dfskgt-api.p.rapidapi.com/search`

**Parámetros:**
- `name` (string) - Término de búsqueda (ej: "pizza", "pasta", "pollo")

**Headers necesarios:**
- `x-rapidapi-key` - Tu API key de RapidAPI
- `x-rapidapi-host` - El host de la API (dfskgt-api.p.rapidapi.com)

## Información de respuesta

La API devuelve un objeto con la siguiente estructura:

```json
{
  "results": [
    {
      "name": "Nombre de la receta",
      "description": "Descripción",
      "ingredients": ["ingrediente 1", "ingrediente 2"],
      "image": "URL de la imagen",
      "id": "identificador"
    }
  ]
}
```

## Funcionalidades principales

### 1. Buscar Recetas
- Ingresa un término en el campo de búsqueda
- Haz clic en el botón "BUSCAR" o presiona Enter
- Los resultados se mostrarán en una tabla

### 2. Ver Detalles
- Haz clic en el botón "DETALLES" de cualquier receta
- Se abrirá un modal con información completa
- Incluye imagen, descripción, ingredientes e información adicional

### 3. Interfaz responsiva
- La tabla se adapta automáticamente en dispositivos móviles
- Modal completamente responsive

## Notas importantes

⚠️ **API Key:** La API key está incluida en el código. En producción, se recomienda:
- Usar variables de entorno
- Implementar un backend proxy
- Nunca exponer la API key en el cliente

## Autor
Desarrollado para evaluación de Servicios Web - 2026

## Licencia
Proyecto educativo
