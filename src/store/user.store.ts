import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { safeLocalStorage } from "@/helpers/storage.helpers";
import { StorageKeys } from "@/constants/storage";

interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface UserState {
  profile: UserProfile | null;
  isAuthenticated: boolean;
  setProfile: (profile: UserProfile | null) => void;
  logout: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      profile: null,
      isAuthenticated: false,
      setProfile: (profile) => set({ profile, isAuthenticated: !!profile }),
      logout: () => set({ profile: null, isAuthenticated: false }),
    }),
    {
      name: StorageKeys.USER,
      storage: createJSONStorage(() => safeLocalStorage),
    }
  )
);
