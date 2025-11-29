## Parte práctica del curso

### Módulo 1: Fundamentos

- QueryClient y QueryClientProvider setup
- React Query Devtools

**Archivos**: _src/app/layout.tsx_, _src/components/Providers.tsx_, _src/lib/queryClient.ts_

### Módulo 2: Configuración de Queries

- Queries básicos
- Estados de error y de carga
- staleTime VS gcTime
- Los distintos estados de un query
- refetchOnMount, refetchOnWindowFocus, refetchInterval
- enabled para queries condicionales
- retry

**Archivos**: _src/app/movie/[id]/page.tsx_

### Módulo 3: Parallel Queries con useQueries

**Situación:** Queremos mostrar varias péliculas por cada género, pero no sabemos cuantos géneros hay de antemano, pueden haber 10, 50, 100 o N géneros.

**useQueries** (distinto a useQuery) nos permite hacer N queries en paralelo dinámicamente. No podemos usar useQuery en un loop (rompe las reglas de hooks)

**Archivos**: _src/app/discover/page.tsx_

### Módulo 4: Paginación Infinita

- useInfiniteQuery setup
- getNextPageParam y getPreviousPageParam
- fetchNextPage, hasNextPage
- Intersection Observer para scroll infinito

**Archivos**: _src/components/InfiniteMovieList.tsx_, _src/app/page.tsx_

### Módulo 5: Paginación Tradicional

**Archivos**: _src/app/search/page.tsx_

### Módulo 6: Prefetching

- prefetchQuery para precargar datos

**Archivos**: _src/components/MovieCard.tsx_

### Módulo 7: Mutations Básicas

- useMutation básico
- onSuccess, onError, onSettled
- Query invalidation

**Archivos**: _src/hooks/useFavorites.ts_, _src/app/favorites/page.tsx_

### Módulo 8: Optimistic Updates

- onMutate para update inmediato
- Rollback en caso de error
- cancelQueries

**Archivos**: _src/hooks/useFavorites.ts_ (función `useToggleFavoriteOptimistic`)

---

## Setup del Proyecto

### 1. Instalar Dependencias

```bash
npm install
```

### 2. Configurar Variables de Entorno

Crea un archivo _.env.local_ en la raíz del proyecto:

```bash
# Copia el archivo de ejemplo
cp .env.example .env.local
```

Luego obtén tu API Key de TMDB:

1. Ve a https://www.themoviedb.org/settings/api
2. Crea una cuenta si no tienes
3. Solicita una API Key (es gratis)
4. Copia tu API Key en el archivo _.env.local_

### 3. Ejecutar el Proyecto

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## Troubleshooting

**Error: "NEXT_PUBLIC_TMDB_API_KEY no está definida"**

- Verifica que creaste el archivo _.env.local_
- Asegúrate de que la variable comience con `NEXT_PUBLIC_`
- Reinicia el servidor de desarrollo después de agregar variables de entorno

**Las imágenes no cargan**

- Verifica tu API key de TMDB
- Asegúrate de tener conexión a internet

**React Query Devtools no aparece**

- Presiona la esquina inferior derecha para abrir las DevTools
- Solo están disponibles en modo desarrollo

---

## Notas para Estudiantes

### Base de Datos en Memoria

Este proyecto utiliza una base de datos simulada en memoria (_src/lib/db.ts_) para almacenar los favoritos. Esto significa que:

- **Los datos persisten** mientras el servidor de Node.js esté corriendo
- **Los datos NO se resetean** cuando haces refresh en el navegador (F5 o Ctrl+R)
- **Los datos SÍ se resetean** cuando reinicias el servidor de desarrollo

### ¿Cómo resetear los favoritos?

Si quieres volver a tener las 3 películas iniciales en favoritos después de haberlas eliminado:

1. Detén el servidor: Presiona `Ctrl + C` en la terminal
2. Vuelve a iniciar el servidor: `npm run dev`
3. Las películas iniciales volverán a aparecer en `/favorites`

**¿Por qué funciona así?**

Un **hard refresh del navegador** solo recarga el cliente (React), pero el servidor de Node.js sigue corriendo con los mismos datos en memoria. Para resetear la "base de datos", necesitas reiniciar el proceso de Node.js.

Esto simula el comportamiento de una base de datos real, donde los datos no desaparecen cuando recargas la página del navegador.