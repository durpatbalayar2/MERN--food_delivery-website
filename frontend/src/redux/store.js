import { configureStore } from "@reduxjs/toolkit";
import userSlice from "../redux/userSlice";
import ownerSlice from "../redux/ownerSlice";

export const store = configureStore({
  reducer: {
    user: userSlice,
    owner: ownerSlice,
  },
});
