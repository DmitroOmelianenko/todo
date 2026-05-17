import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

axios.defaults.baseURL = "https://69ad3080b50a169ec87ed7a6.mockapi.io";

// const baseUrl = "https://6a002f572b7ab34960301f2a.mockapi.io";

export const fetchTodos = createAsyncThunk(
  "todos/fetchTodos",
  async (_, thunkAPI) => {
    try {
      const fetchData = await axios.get(`/todos`);
      const data = fetchData.data;

      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const deleteTodos = createAsyncThunk(
  "todos/deleteTodos",
  async (todoId, thunkAPI) => {
    try {
      const fetchData = await axios.delete(`/todos/${todoId}`);
      const data = fetchData.data

      return data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.message);
    }
  }
)