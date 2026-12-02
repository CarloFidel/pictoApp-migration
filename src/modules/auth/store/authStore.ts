import { deleteItemAsync, getItem, setItem } from 'expo-secure-store';
import { create } from "zustand";
import { createJSONStorage, persist } from 'zustand/middleware';
import { UserState } from "./user-state.interface";


export const useAuthStore = create(
    persist<UserState>(
        (set) => ({
            isLoggedIn: false,
            isSessionExpired: false,

            name: '',
            lastName: '',
            email: '',
            roles: [],
            token: '',
            refreshToken: '',
            avatar: '',

            logIn: (name, lastName, email, roles, token, refreshToken, avatar) => set(() => {
                return {
                    isLoggedIn: true,
                    isSessionExpired: false,

                    name,
                    lastName,
                    email,
                    roles,
                    token,
                    refreshToken,
                    avatar,
                }
            }),
            setAvatar: (avatar) => set({ avatar }),
            logOut: () => set(() => {
                return {
                    isLoggedIn: false,
                    isSessionExpired: false,

                    name: '',
                    lastName: '',
                    email: '',
                    roles: [],
                    token: '',
                    refreshToken: '',
                    avatar: '',

                }
            }),

            sessionExpired: () => set((state) => {
                return {
                    isLoggedIn: false,
                    isSessionExpired: true,

                    name: '',
                    lastName: '',
                    email: '',
                    roles: [],
                    token: '',
                    refreshToken: '',
                    avatar: '',

                }
            }),

        }),
        {
            name: 'auth-storage',
            storage: createJSONStorage(() => ({
                getItem: getItem,
                setItem: setItem,
                removeItem: deleteItemAsync,

            })),
        }
    )
)