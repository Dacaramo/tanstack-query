import { InfiniteMovieList } from '@/components/InfiniteMovieList';

export default function Home() {
  const genres = [
    { id: 28, name: 'Acción' },
    { id: 35, name: 'Comedia' },
    { id: 18, name: 'Drama' },
    { id: 878, name: 'Ciencia Ficción' },
    { id: 27, name: 'Terror' },
  ];

  return (
    <div className='container mx-auto px-4 py-8'>
      <div className='mb-8'>
        <h1 className='text-4xl font-bold mb-2'>Maestría en Tanstack Query</h1>
        <p className='text-base-content/70'>
          Explora películas usando React Query con paginación infinita
        </p>
      </div>

      {genres.map((genre) => {
        return (
          <InfiniteMovieList
            key={genre.id}
            genreId={genre.id}
            genreName={genre.name}
          />
        );
      })}
    </div>
  );
}
