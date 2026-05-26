// File: src/app/rootReducer.ts

import { combineReducers } from '@reduxjs/toolkit';
import { layoutReducer } from '../store/layoutSlice';
import { historyReducer } from '../store/historySlice';
import { mediaReducer } from '../store/mediaSlice';
import { uiReducer } from '../store/uiSlice';

export const rootReducer = combineReducers({
  layout: layoutReducer,
  history: historyReducer,
  media: mediaReducer,
  ui: uiReducer,
});
