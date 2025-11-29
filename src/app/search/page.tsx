'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { searchMovies } from '@/lib/tmdb';
import { MovieGrid } from '@/components/MovieGrid';
import { Pagination } from '@/components/Pagination';

export default function SearchPage() {
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const { data, isLoading, isError, isFetching } = useQuery({
    queryKey: ['search', search, currentPage],
    queryFn: async () => {
      return searchMovies(search, currentPage);
    },
    enabled: search.length > 0,
  });

  const totalPages = data?.total_pages ?? 500;

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setCurrentPage(1); // Resetear a página 1 cuando cambia la búsqueda
  };

  const handleClickOnPrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handleClickOnNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  return (
    <div className='container mx-auto px-4 py-8'>
      <h1 className='text-4xl font-bold mb-8'>Buscar Películas</h1>

      {/* Input de búsqueda */}
      <div className='form-control mb-8'>
        <div className='input-group'>
          <input
            type='text'
            placeholder='Buscar películas...'
            className='input input-bordered input-lg w-full'
            value={search}
            onChange={handleSearch}
          />
          <button className='btn btn-square btn-lg'>
            {isFetching ? (
              <span className='loading loading-spinner'></span>
            ) : (
              <svg
                xmlns='http://www.w3.org/2000/svg'
                className='h-6 w-6'
                fill='none'
                viewBox='0 0 24 24'
                stroke='currentColor'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth='2'
                  d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Resultados */}
      {!search ? (
        <div className='text-center py-12'>
          <p className='text-xl text-base-content/70'>
            Escribe algo para buscar películas
          </p>
        </div>
      ) : isLoading ? (
        <div className='flex justify-center py-12'>
          <span className='loading loading-spinner loading-lg'></span>
        </div>
      ) : isError ? (
        <div className='alert alert-error'>
          <span>Error al buscar películas</span>
        </div>
      ) : (
        <>
          <div className='mb-4'>
            <p className='text-base-content/70'>
              {data?.total_results || 0} resultados encontrados
              {isFetching && (
                <span className='ml-2 loading loading-spinner loading-sm'></span>
              )}
            </p>
          </div>

          <MovieGrid movies={data?.results || []} />

          {/* Paginación */}
          {data && data.total_pages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPrevPageClick={handleClickOnPrevPage}
              onNextPageClick={handleClickOnNextPage}
            />
          )}
        </>
      )}
    </div>
  );
}
