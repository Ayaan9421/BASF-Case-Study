import { configureStore } from '@reduxjs/toolkit';
import reviewsReducer from './reviewsSlice';

export const store = configureStore({
        reducer: {
                reviews: reviewsReducer,
        },
});

// Types for usage with useSelector and useDispatch
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
