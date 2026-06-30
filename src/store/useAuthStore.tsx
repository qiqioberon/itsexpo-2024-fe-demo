import { createSelectorHooks } from 'auto-zustand-selectors-hook';
import { produce } from 'immer';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { removeToken, setToken } from '@/lib/cookies';
import { User, withToken } from '@/types/entities/user';

type AuthStoreType = {
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User & withToken) => void;
  logout: () => void;
  isLoading: boolean;
  stopLoading: () => void;
};

const useAuthStoreBase = create<AuthStoreType>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: true,
      login: (user) => {
        setToken(user.token);
        set(
          produce<AuthStoreType>((state) => {
            state.isAuthenticated = true;
            state.user = user;
          }),
        );
      },
      logout: () => {
        removeToken();
        set(
          produce<AuthStoreType>((state) => {
            state.isAuthenticated = false;
            state.user = null;
          }),
        );
      },
      stopLoading: () => {
        set(
          produce<AuthStoreType>((state) => {
            state.isLoading = false;
          }),
        );
      },
    }),
    { name: '@itsexpo/auth' },
  ),
);

const useAuthStore = createSelectorHooks(useAuthStoreBase);

export default useAuthStore;
