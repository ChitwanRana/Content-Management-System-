import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { type LayoutBlock } from '../types';

interface LayoutState {
  blocks: LayoutBlock[];
  isDirty: boolean;
}

const initialState: LayoutState = { blocks: [], isDirty: false };

const layoutSlice = createSlice({
  name: 'layout',
  initialState,
  reducers: {
    setLayoutBlocks: (state, action: PayloadAction<LayoutBlock[]>) => {
      state.blocks = action.payload;
      state.isDirty = false;
    },
    updateBlockData: (state, action: PayloadAction<{ index: number; data: string }>) => {
      const { index, data } = action.payload;
      if (state.blocks[index]) {
        state.blocks[index].data = data;
        state.isDirty = true;
      }
    },
  },
});

export const { setLayoutBlocks, updateBlockData } = layoutSlice.actions;
export const layoutReducer = layoutSlice.reducer;
