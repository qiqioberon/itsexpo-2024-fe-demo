import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import * as React from 'react';

import LoadingPage from '@/components/Loading';
import { showToast } from '@/components/Toast';
import api from '@/lib/api';
import { getToken, removeToken } from '@/lib/cookies';
import useAuthStore from '@/store/useAuthStore';
import { ApiResponse } from '@/types/api';
import { Role } from '@/types/entities/role';
import { User } from '@/types/entities/user';

export const USER_ROUTE = '/';
export const ADMIN_ROUTE = '/admin';
const LOGIN_ROUTE = '/auth/login';

const hasPermission = (user: User | null, routeRole: Role[]) => {
  const roleCheck = routeRole.some((role) => user?.role.includes(role));

  return roleCheck;
};

/**
 * Add role-based access control to a component
 *
 * @see https://react-typescript-cheatsheet.netlify.app/docs/hoc/full_example/
 * @see https://github.com/mxthevs/nextjs-auth/blob/main/src/components/withAuth.tsx
 */

export default function withAuth<T>(
  Component: React.ComponentType<T>,
  routeRole: 'auth' | Role[],
) {
  function ComponentWithAuth(props: T) {
    const router = useRouter();
    const redirect = useSearchParams().get('redirect');
    const pathname = usePathname();

    //#region  //*=========== STORE ===========
    const isAuthenticated = useAuthStore.useIsAuthenticated();
    const isLoading = useAuthStore.useIsLoading();
    const login = useAuthStore.useLogin();
    const logout = useAuthStore.useLogout();
    const stopLoading = useAuthStore.useStopLoading();
    const user = useAuthStore.useUser();
    //#endregion  //*=========== STORE ===========

    // check if user is authenticated
    const checkAuth = React.useCallback(() => {
      const token = getToken();
      if (!token) {
        isAuthenticated && logout();
        stopLoading();
        return;
      }

      const loadUser = async () => {
        try {
          const res = await api.get<ApiResponse<User>>('/user/me');
          if (!res.data.data) {
            showToast('Invalid login session', 'Please login again', 'ERROR');
            throw new Error('Invalid login session');
          }

          login({
            ...res.data.data,
            token: token + '',
          });
        } catch (err) {
          removeToken();
        } finally {
          stopLoading();
        }
      };

      loadUser();
    }, [isAuthenticated, login, logout, stopLoading]);

    React.useEffect(() => {
      // run checkAuth every page visit
      checkAuth();

      // run checkAuth every focus changes
      window.addEventListener('focus', checkAuth);

      return () => {
        window.removeEventListener('focus', checkAuth);
      };
    }, [checkAuth]);

    React.useEffect(() => {
      if (!isLoading) {
        if (isAuthenticated) {
          // Prevent authenticated user from accessing auth or other role pages
          if (routeRole === 'auth') {
            if (redirect) {
              router.replace(redirect as string);
            } else {
              if (user?.role.includes('admin')) {
                router.replace(ADMIN_ROUTE);
              } else {
                router.replace(USER_ROUTE);
              }
            }
          } else if (!hasPermission(user, routeRole)) {
            showToast(
              'You do not have permission to access this page',
              'Please login to continue',
              'ERROR',
            );
            if (user?.role.includes('admin')) {
              router.replace(ADMIN_ROUTE);
            } else {
              router.replace(USER_ROUTE);
            }
          }
        } else {
          // Prevent unauthenticated user from accessing protected pages
          if (routeRole !== 'auth') {
            showToast(
              'You do not have permission to access this page',
              'Please login to continue',
              'ERROR',
            );
            router.replace(`${LOGIN_ROUTE}?redirect=${pathname}`);
          }
        }
      }
    }, [isAuthenticated, isLoading, pathname, redirect, router, user]);

    if (
      // If unauthenticated user want to access protected pages
      ((isLoading || !isAuthenticated) && routeRole !== 'auth') ||
      ((isLoading || isAuthenticated) &&
        routeRole !== 'auth' &&
        !hasPermission(user, routeRole))
    ) {
      return <LoadingPage />;
    }

    return <Component {...(props as T)} user={user} />;
  }

  return ComponentWithAuth;
}
