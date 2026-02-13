import { createAsyncThunk } from "@reduxjs/toolkit";
import { createUserInDb, getUserByClerkId } from "./auth.api";

export const fetchAuthUserThunk = createAsyncThunk(
  "auth/fetchUser",
  async (clerkId: string) => {
    const data = await getUserByClerkId(clerkId);
    return data[0];
  },
);

export const createUserThunk = createAsyncThunk(
  "auth/createUser",
  async (user: {
    clerkUserId: string;
    fullName: string,
    email: string;
    role: string;
    permissions: string[];
  }) => {
    const data = await createUserInDb(user);
    return data;
  },
);
