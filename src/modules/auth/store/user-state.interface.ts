export interface UserState {
    name?: string;
    lastName?: string;
    email: string;
    roles?: string[];
    token?: string;
    refreshToken?: string;
    avatar?: string;
    isSessionExpired?: boolean;

    isLoggedIn: boolean;

    logIn: (
        name: string,
        lastName: string,
        email: string,
        roles: string[],
        token: string,
        refreshToken: string,
        avatar?: string,
    ) => void;
    
    logOut: () => void;
    
    sessionExpired: () => void;
}