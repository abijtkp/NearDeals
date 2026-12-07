import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    access: localStorage.getItem('access') || null,
    refresh: localStorage.getItem('refresh') || null,
    username: localStorage.getItem('username') || '',
    userId: Number(localStorage.getItem('userId')) || null,
    isAuthenticated: !!localStorage.getItem('access'),
};

const authSlice = createSlice({
    name: 'auth',
    initialState,

    reducers: {
        setCredentials: (state, action) => {
            const { access, refresh, userId } = action.payload;
            const username = action.payload.username || state.username;

            state.access = access;
            state.refresh = refresh;
            state.username = username;
            state.userId = userId ?? state.userId;
            state.isAuthenticated = true;

            localStorage.setItem('access', access);
            localStorage.setItem('refresh', refresh);
            localStorage.setItem('username', username);

            if (userId !== undefined && userId !== null) {
                localStorage.setItem('userId', userId);
            }
        },

        logout: (state) => {
            state.access = null;
            state.refresh = null;
            state.username = '';
            state.userId = null;
            state.isAuthenticated = false;

            localStorage.removeItem('access');
            localStorage.removeItem('refresh');
            localStorage.removeItem('username');
            localStorage.removeItem('userId');
        },
    },
});

export const { setCredentials, logout } = authSlice.actions;

export default authSlice.reducer;
