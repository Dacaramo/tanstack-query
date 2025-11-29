'use client';

import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Favorite } from '@/types/favorite';

export function useGetFavorites() {
  return useQuery<Favorite[]>({
    queryKey: ['favorites'],
    queryFn: async () => {
      const { data } = await axios.get('/api/favorites');
      return data;
    },
  });
}
