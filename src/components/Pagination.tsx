import { MouseEventHandler } from 'react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPrevPageClick: MouseEventHandler<HTMLButtonElement>;
  onNextPageClick: MouseEventHandler<HTMLButtonElement>;
}

export function Pagination({
  currentPage,
  totalPages,
  onPrevPageClick,
  onNextPageClick,
}: PaginationProps) {
  return (
    <div className='flex justify-center items-center gap-2 my-8'>
      <button
        className='btn btn-primary'
        onClick={onPrevPageClick}
        disabled={currentPage === 1}
      >
        « Anterior
      </button>

      <div className='flex items-center gap-2'>
        <span className='text-sm'>
          Página {currentPage} de {totalPages}
        </span>
      </div>

      <button
        className='btn btn-primary'
        onClick={onNextPageClick}
        disabled={currentPage >= totalPages}
      >
        Siguiente »
      </button>
    </div>
  );
}
