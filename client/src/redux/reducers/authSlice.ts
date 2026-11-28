import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store";
import decodeJwtToken from "../../utils/decode";

const readStoredToken = (key: "accessToken" | "refreshToken"): string => {
  const raw = localStorage.getItem(key);
  if (!raw) return "";
  try {
    const parsed = JSON.parse(raw);
    return parsed?.[key] || "";
  } catch {
    return raw;
  }
};

const accessToken = readStoredToken("accessToken");
const refreshToken = readStoredToken("refreshToken");
const decodedToken = accessToken ? decodeJwtToken(accessToken) : null;

const initialState = {
  data: {
    accessToken,
    refreshToken,
  },
  isLoggedIn: Boolean(accessToken),
  userType: decodedToken?.payload?.role || "",
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setToken(
      state,
      action: PayloadAction<{ accessToken: string; refreshToken: string ,userType:string}>
    ) {
      localStorage.setItem(
        "accessToken",
        JSON.stringify({
          accessToken: action.payload.accessToken,
        })
      );
      localStorage.setItem(
        "refreshToken",
        JSON.stringify({
          refreshToken: action.payload.refreshToken,
        })
      );
      state.data = {
        accessToken: action.payload.accessToken,
        refreshToken: action.payload.refreshToken,
      };
      state.isLoggedIn = true;
      state.userType=action.payload.userType
    },
    clearToken(state) {
      state.data = {
        accessToken: "",
        refreshToken: "",
      };
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      state.isLoggedIn = false;
      state.userType=""
    },
  },
});

export const { setToken, clearToken } = authSlice.actions;

export const selectAuth = (state: RootState) => state.auth.data;

export const selectAccessToken = (state: RootState) => {
  return state.auth.data.accessToken || "";
};
export const selectIsLoggedIn = (state: RootState) => {
  return state.auth.isLoggedIn;
};

export const selectUserType = (state:RootState)=>state.auth.userType

export const authReducer = authSlice.reducer;
