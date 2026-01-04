import { createAsyncThunk } from "@reduxjs/toolkit";
import apiConfig from "../../API/apiConfig.js";

export const FetchAllToDos = createAsyncThunk(
  "/todo/FetchAllToDos",
  async (_, thunkAPI) => {
    try {
      const response = await apiConfig.get("/");
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);

// Create Todo
export const CreateToDo = createAsyncThunk(
  "/todo/CreateToDo",
  async (taskData, thunkAPI) => {
    try {
      const response = await apiConfig.post("/", taskData);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);

// Update Todo
export const UpdateToDo = createAsyncThunk(
  "/todo/UpdateToDo",
  async ({ id, todoData }) => {
    const response = await apiConfig.put(`/${id}`, todoData);
    return response.data;
  }
);

// Delete todo
export const DeleteToDo = createAsyncThunk("/todo/DeleteToDo", async (id) => {
  const response = await apiConfig.delete(`/${id}`);
  return id
});

// Toggle Tasks
export const ToggleTasks = createAsyncThunk("/todo/ToggleTasks", async (id) => {
    const response = await apiConfig.patch(`/${id}/toggle`)
    return response.data
})