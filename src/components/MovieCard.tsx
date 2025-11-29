'use client';

import Link from 'next/link';
import Image from 'next/image';
import { getImageUrl, getMovie } from '@/lib/tmdb';
import type { Movie } from '@/types/movie';
import { useQueryClient } from '@tanstack/react-query';

interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  const queryClient = useQueryClient();

  const handleMouseEnter = () => {
    queryClient.prefetchQuery({
      queryKey: ['movie', movie.id],
      queryFn: () => {
        return getMovie(movie.id);
      },
    });
  };

  return (
    <Link
      href={`/movie/${movie.id}`}
      className='card bg-base-300 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 shrink-0 h-full flex flex-col'
      onMouseEnter={handleMouseEnter}
    >
      <figure className='relative aspect-2/3 w-full shrink-0'>
        <Image
          src={getImageUrl(movie.poster_path, 'w500')}
          alt={movie.title}
          fill
          className='object-cover'
          sizes='(max-width: 768px) 50vw, 33vw'
        />
      </figure>
      <div className='card-body p-3 grow'>
        <h2 className='card-title text-sm line-clamp-2 min-h-10'>
          {movie.title}
        </h2>
        <div className='flex items-center gap-2 mt-auto'>
          <div className='badge badge-primary badge-sm'>
            ⭐ {movie.vote_average.toFixed(1)}
          </div>
          <div className='text-xs text-base-content/70'>
            {movie.release_date?.split('-')[0] || 'N/A'}
          </div>
        </div>
      </div>
    </Link>
  );
}
