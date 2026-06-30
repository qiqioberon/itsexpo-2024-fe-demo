import { useQuery } from '@tanstack/react-query';

import api from '@/lib/api';
import { ApiResponse } from '@/types/api';
import { AdminDetailGIGSType } from '@/types/entities/admin';

export const useGetTeamGigsData = (id?: string) => {
  const { data: teamData, isPending: isLoading } = useQuery({
    queryKey: ['detailAdminGIGS', id],
    queryFn: async () => {
      const { data } = await api.get<ApiResponse<AdminDetailGIGSType>>(
        `/gigs/${id}`,
      );
      return data;
    },
    enabled: !!id,
  });

  return {
    teamData,
    isLoading,
  };
};
