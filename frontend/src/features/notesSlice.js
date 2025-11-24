import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// fetch notes (protected)
export const fetchNotes = createAsyncThunk(
  "notes/fetchNotes",
  async (token) => {
    const res = await fetch("http://localhost:5001/notes", {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("Failed to fetch notes");
    return res.json();
  }
);

// add note (protected)
export const addNote = createAsyncThunk(
  "notes/addNote",
  async ({ token, text }) => {
    const res = await fetch("http://localhost:5001/notes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ text }),
    });
    if (!res.ok) throw new Error("Failed to add note");
    return res.json();
  }
);

const notesSlice = createSlice({
  name: "notes",
  initialState: {
    list: [],
    status: "idle",
    error: null,
  },
  reducers: {
    clearNotes: (state) => {
      state.list = [];
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotes.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchNotes.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.list = action.payload;
      })
      .addCase(fetchNotes.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(addNote.fulfilled, (state, action) => {
        state.list.push(action.payload);
      });
  },
});

export const { clearNotes } = notesSlice.actions;
export default notesSlice.reducer;
