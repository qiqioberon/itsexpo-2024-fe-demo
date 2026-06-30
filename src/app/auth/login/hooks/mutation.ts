import { useMutation } from '@tanstack/react-query';
import { AxiosError, AxiosResponse } from 'axios';
import { useRouter } from 'next/navigation';

import { ADMIN_ROUTE, USER_ROUTE } from '@/components/hoc/withAuth';
import { showToast } from '@/components/Toast';
import api from '@/lib/api';
import { setToken } from '@/lib/cookies';
import useAuthStore from '@/store/useAuthStore';
import { ApiError, ApiResponse } from '@/types/api';
import {
  LoginFormRequest,
  LoginFormResponse,
} from '@/types/entities/auth/login';
import { User } from '@/types/entities/user';

export const useLoginMutation = () => {
  const router = useRouter();
  const { login } = useAuthStore();

  const { mutateAsync: handleLogin, isPending } = useMutation<
    AxiosResponse<ApiResponse<LoginFormResponse>>,
    AxiosError<ApiError>,
    LoginFormRequest
  >({
    mutationFn: async (data: LoginFormRequest) => {
      const res = await api.post<ApiResponse<LoginFormResponse>>(
        '/user/login',
        data,
      );

      const { token } = res.data.data;
      setToken(token);

      const user = await api.get<ApiResponse<User>>('/user/me');
      if (user) login({ ...user.data.data, token: token });

      return res;
    },
    onSuccess: (res) => {
      showToast('Login success!', 'You have successfully logged in', 'SUCCESS');
      router.push(res.data.data.role === 'user' ? USER_ROUTE : ADMIN_ROUTE);
    },
    onError: (err) => {
      showToast(
        "Welcome back! You've successfully logged in.",
        err.response?.data.error ||
          'Unable to log in. Please check your credentials and try again.',
        'ERROR',
      );
    },
  });
  return { handleLogin, isPending };
};
