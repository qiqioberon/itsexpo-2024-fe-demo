import { useQuery } from '@tanstack/react-query';

import api from '@/lib/api';
import { ApiResponse } from '@/types/api';
import { LinkShortenerResponse } from '@/types/entities/link-shortener';

export const useGetFullUrlQuery = ({ slug }: { slug: string }) => {
  const { data: urlData, isPending: isLoading } = useQuery({
    queryKey: ['redirect'],
    queryFn: async () => {
      const { data } = await api.get<ApiResponse<LinkShortenerResponse>>(
        `/links/${slug}`,
      );
      return data;
    },
    enabled: !!slug,
  });

  return {
    urlData,
    isLoading,
  };
};
