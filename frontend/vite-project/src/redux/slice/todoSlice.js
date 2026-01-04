import { createSlice } from "@reduxjs/toolkit";
import {
  CreateToDo,
  DeleteToDo,
  FetchAllToDos,
  ToggleTasks,
  UpdateToDo,
} from "../thunk/todosThunk";

const todoSlice = createSlice({
  name: "todo",
  initialState: {
    tasks: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch all todos
      .addCase(FetchAllToDos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(FetchAllToDos.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload;
      })
      .addCase(FetchAllToDos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload.message;
      })
      // Create todos
      .addCase(CreateToDo.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(CreateToDo.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks.push(action.payload);
      })
      .addCase(CreateToDo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload.message;
      })
      // Update todos
      .addCase(UpdateToDo.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(UpdateToDo.fulfilled, (state, action) => {
        state.loading = false;
        const updatedTodo = action.payload;
        const index = state.tasks.findIndex(
          (task) => task._id === updatedTodo._id
        ); // check this

        if (index !== -1) {
          state.tasks[index] = updatedTodo;
        }
      })
      .addCase(UpdateToDo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload.message;
      })
      // Delete todos
      .addCase(DeleteToDo.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(DeleteToDo.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = state.tasks.filter((task) => task._id !== action.payload);
      })
      .addCase(DeleteToDo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload.message;
      })
      // Toggle tasks
      .addCase(ToggleTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(ToggleTasks.fulfilled, (state, action) => {
        state.loading = false;
        const updatedTask = action.payload;

        const index = state.tasks.findIndex(
          (task) => task._id === updatedTask._id
        );

        if (index !== -1) {
          state.tasks[index] = updatedTask;
        }
      })
      .addCase(ToggleTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload.message;
      });
  },
});

export default todoSlice.reducer;
