import { useMutation } from '@tanstack/react-query';
import { AxiosError, AxiosResponse } from 'axios';

import { showToast } from '@/components/Toast';
import api from '@/lib/api';
import { ApiError, ApiResponse } from '@/types/api';
import {
  LinkShortenerRequest,
  LinkShortenerResponse,
} from '@/types/entities/link-shortener';

export const useCreateNewShortener = (
  setSlug: React.Dispatch<React.SetStateAction<string>>,
) => {
  const { mutateAsync: LinkMutation, isPending } = useMutation<
    AxiosResponse<ApiResponse<LinkShortenerResponse>>,
    AxiosError<ApiError>,
    LinkShortenerRequest
  >({
    mutationFn: async (data: LinkShortenerRequest) => {
      return await api.post<ApiResponse<LinkShortenerResponse>>('/links', data);
    },
    onSuccess: (res) => {
      setSlug(res.data.data.slug);
      showToast(
        'Link shortener successfully created!',
        'Your link has been successfully shortened and is ready to use',
        'SUCCESS',
      );
    },
    onError: (err) => {
      showToast(
        'An error occurred!',
        err.response?.data.message ||
          'There was an issue creating the short link. Please try again later.',
        'ERROR',
      );
    },
  });

  return { LinkMutation, isPending };
};
