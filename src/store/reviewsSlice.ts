import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface Review {
        bookId: string;
        rating: number;
        text: string;
}

export interface ReviewsState {
        byBookId: Record<string, Review>;
}

const initialState: ReviewsState = {
        byBookId: {},
};

const reviewsSlice = createSlice({
        name: 'reviews',
        initialState,
        reducers: {
                setReviewForBook: (state, action: PayloadAction<Review>) => {
                        const review = action.payload;
                        state.byBookId[review.bookId] = review;
                },
        },
});

export const { setReviewForBook } = reviewsSlice.actions;

export const selectReviewByBookId = (state: { reviews: ReviewsState }, bookId: string) =>
        state.reviews.byBookId[bookId];

export default reviewsSlice.reducer;
