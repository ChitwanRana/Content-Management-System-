import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface UiState {
  isSidebarOpen: boolean;
  activeModalId: string | null;
}

const initialState: UiState = { isSidebarOpen: true, activeModalId: null };

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar: (state) => { state.isSidebarOpen = !state.isSidebarOpen; },
    setModal: (state, action: PayloadAction<string | null>) => { state.activeModalId = action.payload; },
  },
});

export const { toggleSidebar, setModal } = uiSlice.actions;
export const uiReducer = uiSlice.reducer;
