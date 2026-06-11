import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface AuthUser {
  id: string;
  email: string;
  role: "admin" | "manager";
}

interface AuthState {
  user: AuthUser | null;
  loading: boolean;
}

const STORAGE_KEY = "auth_user";

const storage = {
  get: (): AuthUser | null => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as AuthUser) : null;
    } catch {
      return null;
    }
  },

  set: (user: AuthUser) =>
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user)),
  clear: () => localStorage.removeItem(STORAGE_KEY),
};

const initialState: AuthState = {
  user: typeof window !== "undefined" ? storage.get() : null,
  loading: true,
};

export const fetchMe = createAsyncThunk("/auth/fetchMe", async () => {
  const res = await fetch("/api/auth/me");
  if (!res.ok) return null;
  return res.json() as Promise<AuthUser>;
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<AuthUser>) {
      state.user = action.payload;
      storage.set(action.payload);
    },
    clearUser(state) {
      state.user = null;
      storage.clear();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMe.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMe.fulfilled, (state, action) => {
        state.user = action.payload;
        state.loading = false;
        if (action.payload) {
          storage.set(action.payload);
        } else {
          storage.clear();
        }
      })
      .addCase(fetchMe.rejected, (state) => {
        state.user = null;
        state.loading = false;
        storage.clear();
      });
  },
});

export const { setUser, clearUser } = authSlice.actions;
export default authSlice.reducer;
