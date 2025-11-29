'use client';

import { useParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import Image from 'next/image';
import {
  getMovieCredits,
  getMovieVideos,
  getImageUrl,
  discoverMoviesByGenre,
  getMovie,
} from '@/lib/tmdb';
import { FavoriteButton } from '@/components/FavoriteButton';
import { MovieCard } from '@/components/MovieCard';

export default function MovieDetailPage() {
  const params = useParams();
  const movieId = Number(params.id);

  const {
    data: movie,
    isLoading: isLoadingMovie,
    isError: isErrorMovie,
  } = useQuery({
    queryKey: ['movie', movieId],
    queryFn: () => {
      return getMovie(movieId);
    },
    staleTime: (1 / 6) * 60 * 1000,
    gcTime: (1 / 2) * 60 * 1000,
    refetchOnMount: true,
    refetchOnWindowFocus: false,
    refetchInterval: false,
  });

  const { data: credits, isLoading: isLoadingCredits } = useQuery({
    queryKey: ['movie', movieId, 'credits'],
    queryFn: () => {
      return getMovieCredits(movieId);
    },
  });

  const { data: videos, isLoading: isLoadingVideos } = useQuery({
    queryKey: ['movie', movieId, 'videos'],
    queryFn: () => {
      return getMovieVideos(movieId);
    },
  });

  const firstGenreId = movie?.genres?.[0]?.id;

  const { data: similarMovies, isLoading: isLoadingSimilar } = useQuery({
    queryKey: ['movies', 'similar', firstGenreId],
    queryFn: () => {
      return discoverMoviesByGenre(firstGenreId!, 1);
    },
    enabled: firstGenreId !== undefined,
  });

  if (isLoadingMovie) {
    return (
      <div className='container mx-auto px-4 py-8'>
        <div className='flex flex-col gap-8'>
          <div className='skeleton h-96 w-full'></div>
          <div className='skeleton h-32 w-3/4'></div>
          <div className='skeleton h-20 w-1/2'></div>
        </div>
      </div>
    );
  }

  if (isErrorMovie || !movie) {
    return (
      <div className='container mx-auto px-4 py-8'>
        <div className='alert alert-error'>
          <span>Error al cargar la película</span>
        </div>
      </div>
    );
  }

  const trailer = videos?.results.find((v) => {
    return v.type === 'Trailer' && v.site === 'YouTube';
  });
  const cast = credits?.cast.slice(0, 10) || [];

  return (
    <div className='container mx-auto px-4 py-8'>
      {/* Hero Section */}
      <div className='relative h-96 rounded-lg overflow-hidden mb-8'>
        <Image
          src={getImageUrl(movie.backdrop_path, 'original')}
          alt={movie.title}
          fill
          className='object-cover'
          priority
        />
        <div className='absolute inset-0 bg-linear-to-t from-base-100 to-transparent'></div>
      </div>

      <div className='grid md:grid-cols-3 gap-8'>
        {/* Poster */}
        <div>
          <div className='relative aspect-2/3 w-full rounded-lg overflow-hidden'>
            <Image
              src={getImageUrl(movie.poster_path, 'w500')}
              alt={movie.title}
              fill
              className='object-cover'
            />
          </div>
        </div>

        {/* Detalles */}
        <div className='md:col-span-2'>
          <h1 className='text-4xl font-bold mb-4'>{movie.title}</h1>

          {movie.tagline && (
            <p className='text-xl text-base-content/70 italic mb-4'>
              {movie.tagline}
            </p>
          )}

          <div className='flex gap-2 mb-4'>
            {movie.genres.map((genre) => {
              return (
                <div
                  key={genre.id}
                  className='badge badge-primary'
                >
                  {genre.name}
                </div>
              );
            })}
          </div>

          <div className='stats shadow mb-6'>
            <div className='stat'>
              <div className='stat-title'>Rating</div>
              <div className='stat-value text-primary'>
                ⭐ {movie.vote_average.toFixed(1)}
              </div>
              <div className='stat-desc'>{movie.vote_count} votos</div>
            </div>

            <div className='stat'>
              <div className='stat-title'>Duración</div>
              <div className='stat-value text-2xl'>{movie.runtime} min</div>
            </div>

            <div className='stat'>
              <div className='stat-title'>Estreno</div>
              <div className='stat-value text-2xl'>{movie.release_date}</div>
            </div>
          </div>

          <div className='mb-6'>
            <FavoriteButton movie={movie} />
          </div>

          <h2 className='text-2xl font-bold mb-2'>Sinopsis</h2>
          <p className='text-base-content/80 mb-6'>{movie.overview}</p>

          {/* Trailer */}
          {trailer && (
            <div className='mb-6'>
              <h2 className='text-2xl font-bold mb-4'>Trailer</h2>
              <div className='aspect-video'>
                <iframe
                  width='100%'
                  height='100%'
                  src={`https://www.youtube.com/embed/${trailer.key}`}
                  title='Trailer'
                  allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
                  allowFullScreen
                  className='rounded-lg'
                ></iframe>
              </div>
            </div>
          )}

          {/* Cast */}
          {isLoadingCredits ? (
            <div className='skeleton h-32 w-full'></div>
          ) : cast.length > 0 ? (
            <div>
              <h2 className='text-2xl font-bold mb-4'>Reparto Principal</h2>
              <div className='grid grid-cols-2 md:grid-cols-5 gap-4'>
                {cast.map((actor) => {
                  return (
                    <div
                      key={actor.cast_id}
                      className='text-center'
                    >
                      <div className='avatar mb-2'>
                        <div className='w-20 rounded-full'>
                          {actor.profile_path ? (
                            <Image
                              src={getImageUrl(actor.profile_path, 'w200')}
                              alt={actor.name}
                              width={80}
                              height={80}
                            />
                          ) : (
                            <div className='bg-base-300 w-20 h-20 rounded-full flex items-center justify-center'>
                              👤
                            </div>
                          )}
                        </div>
                      </div>
                      <p className='font-semibold text-sm'>{actor.name}</p>
                      <p className='text-xs text-base-content/70'>
                        {actor.character}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {/* Sección de películas similares */}
      {isLoadingSimilar ? (
        <div className='mt-12'>
          <h2 className='text-2xl font-bold mb-4'>Películas Similares</h2>
          <div className='grid grid-cols-2 md:grid-cols-5 gap-4'>
            {[...Array(5)].map((_, i) => {
              return (
                <div
                  key={i}
                  className='skeleton h-80'
                ></div>
              );
            })}
          </div>
        </div>
      ) : similarMovies && similarMovies.results.length > 0 ? (
        <div className='mt-12'>
          <h2 className='text-2xl font-bold mb-4'>
            Más películas de {movie.genres[0]?.name || 'este género'}
          </h2>
          <div className='grid grid-cols-2 md:grid-cols-5 gap-4'>
            {similarMovies.results
              .filter((m) => {
                return m.id !== movie.id;
              })
              .slice(0, 5)
              .map((similarMovie) => {
                return (
                  <MovieCard
                    key={similarMovie.id}
                    movie={similarMovie}
                  />
                );
              })}
          </div>
        </div>
      ) : null}
    </div>
  );
}
