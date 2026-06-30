import { useQuery } from '@tanstack/react-query';

import api from '@/lib/api';
import { ApiResponse } from '@/types/api';
import { User } from '@/types/entities/user';

export const useQueryMe = () => {
  const { data: userData, isPending } = useQuery({
    queryKey: ['me'],
    queryFn: async () => {
      const { data } = await api.get<ApiResponse<User>>('/user/me');
      return data;
    },
  });

  const users = userData?.data ?? null;

  return { users, isPending };
};
