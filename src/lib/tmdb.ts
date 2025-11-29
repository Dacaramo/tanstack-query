import axios from 'axios';
import type {
  Movie,
  MovieDetails,
  TMDBResponse,
  Credits,
  VideosResponse,
  Genre,
} from '@/types/movie';

const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const BASE_URL = process.env.NEXT_PUBLIC_TMDB_BASE_URL;
const IMAGE_BASE_URL = process.env.NEXT_PUBLIC_TMDB_IMAGE_BASE_URL;

if (!API_KEY) {
  throw new Error(
    'NEXT_PUBLIC_TMDB_API_KEY no está definida en las variables de entorno'
  );
}

const tmdbClient = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
  },
});

export const getImageUrl = (
  path: string | null,
  size: 'w200' | 'w500' | 'original' = 'w500'
) => {
  if (!path) return '/placeholder-movie.svg';
  return `${IMAGE_BASE_URL}/${size}${path}`;
};

export async function getPopularMovies(
  page: number = 1
): Promise<TMDBResponse<Movie>> {
  const { data } = await tmdbClient.get<TMDBResponse<Movie>>('/movie/popular', {
    params: { page },
  });
  return data;
}

export async function getMovie(movieId: number): Promise<MovieDetails> {
  const { data } = await tmdbClient.get<MovieDetails>(`/movie/${movieId}`);
  return data;
}

export async function getMovieCredits(movieId: number): Promise<Credits> {
  const { data } = await tmdbClient.get<Credits>(`/movie/${movieId}/credits`);
  return data;
}

export async function getMovieVideos(movieId: number): Promise<VideosResponse> {
  const { data } = await tmdbClient.get<VideosResponse>(
    `/movie/${movieId}/videos`
  );
  return data;
}

export async function searchMovies(
  query: string,
  page: number = 1
): Promise<TMDBResponse<Movie>> {
  const { data } = await tmdbClient.get<TMDBResponse<Movie>>('/search/movie', {
    params: { query, page },
  });
  return data;
}

export async function discoverMoviesByGenre(
  genreId: number,
  page: number = 1
): Promise<TMDBResponse<Movie>> {
  const { data } = await tmdbClient.get<TMDBResponse<Movie>>(
    '/discover/movie',
    {
      params: {
        with_genres: genreId,
        page,
        sort_by: 'popularity.desc',
      },
    }
  );
  return data;
}

export async function getGenres(): Promise<{ genres: Genre[] }> {
  const { data } = await tmdbClient.get<{ genres: Genre[] }>(
    '/genre/movie/list'
  );
  return data;
}
