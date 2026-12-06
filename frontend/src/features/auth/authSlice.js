import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    access: localStorage.getItem('access') || null,
    refresh: localStorage.getItem('refresh') || null,
    username: localStorage.getItem('username') || '',
    isAuthenticated: !!localStorage.getItem('access'),
    };

const authSlice = createSlice({
  name: 'auth',
  initialState,

  reducers: {
    setCredentials: (state, action) => {
      const { access, refresh } = action.payload;
      const username = action.payload.username || state.username;

      state.access = access;
      state.refresh = refresh;
      state.username = username;
      state.isAuthenticated = true;

      localStorage.setItem('access', access);
      localStorage.setItem('refresh', refresh);
      localStorage.setItem('username', username);
    },

    logout: (state) => {
      state.access = null;
      state.refresh = null;
      state.username = '';
      state.isAuthenticated = false;

      localStorage.removeItem('access');
      localStorage.removeItem('refresh');
      localStorage.removeItem('username');
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;

export default authSlice.reducer;