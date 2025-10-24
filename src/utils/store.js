import { configureStore } from '@reduxjs/toolkit';
import userSlices from '../slices/userSlices';
import themeSlices from '../slices/themeSlices';
import workspaceSlice from '../slices/workspaces';
import scalewaySlices from '../slices/scalewaySlices';

const store = configureStore({
  reducer: {
    user: userSlices,
    workspace: workspaceSlice,
    theme: themeSlices,
    scaleway: scalewaySlices,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export default store;
