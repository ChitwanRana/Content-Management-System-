import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { type Media } from '../types';

interface MediaState {
  cachedMedia: Media[];
}

const initialState: MediaState = { cachedMedia: [] };

const mediaSlice = createSlice({
  name: 'media',
  initialState,
  reducers: {
    setCachedMedia: (state, action: PayloadAction<Media[]>) => { state.cachedMedia = action.payload; },
    appendMediaItem: (state, action: PayloadAction<Media>) => { state.cachedMedia.unshift(action.payload); },
  },
});

export const { setCachedMedia, appendMediaItem } = mediaSlice.actions;
export const mediaReducer = mediaSlice.reducer;
