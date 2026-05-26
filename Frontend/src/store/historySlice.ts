import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { type LayoutBlock } from '../types';

interface HistoryState {
  past: LayoutBlock[][];
  future: LayoutBlock[][];
}

const initialState: HistoryState = { past: [], future: [] };

const historySlice = createSlice({
  name: 'history',
  initialState,
  reducers: {
    pushToHistory: (state, action: PayloadAction<LayoutBlock[]>) => {
      state.past.push(action.payload);
      state.future = []; // Clear redo stack on manual mutation
    },
    clearHistory: (state) => {
      state.past = [];
      state.future = [];
    },
  },
});

export const { pushToHistory, clearHistory } = historySlice.actions;
export const historyReducer = historySlice.reducer;
