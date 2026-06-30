import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { AxiosResponse } from 'axios';
import { useRouter } from 'next/navigation';

import { showToast } from '@/components/Toast';
import api from '@/lib/api';
import { ApiError } from '@/types/api';
import { RegisterFormRequest } from '@/types/entities/auth/register';

export const useRegisterMutation = () => {
  const router = useRouter();
  const { mutateAsync: mutateRegister, isPending } = useMutation<
    AxiosResponse,
    AxiosError<ApiError>,
    RegisterFormRequest
  >({
    mutationFn: async (data: RegisterFormRequest) => {
      return await api.post('/user', data);
    },
    onSuccess: () => {
      showToast(
        'Registration Complete!',
        'Your account has been successfully created. Welcome aboard!',
        'SUCCESS',
      );
      router.push('/auth/login');
    },
    onError: (err) => {
      showToast(
        'An error occurred!',
        err.response?.data.message ||
          'There was an issue creating your account. Please try again later.',
        'ERROR',
      );
    },
  });
  return { mutateRegister, isPending };
};
