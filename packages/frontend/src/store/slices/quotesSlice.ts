import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Quote, QuoteFormData, QuotesState } from '../../types';
import axios from 'axios';

const initialState: QuotesState = {
  quotes: [],
  selectedQuote: null,
  isLoading: false,
  error: null,
};

export const fetchQuotes = createAsyncThunk(
  'quotes/fetchQuotes',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get('/api/quotes');
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch quotes');
    }
  }
);

export const addQuote = createAsyncThunk(
  'quotes/addQuote',
  async (quoteData: QuoteFormData, { rejectWithValue }) => {
    try {
      const response = await axios.post('/api/quotes', quoteData);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to add quote');
    }
  }
);

export const updateQuote = createAsyncThunk(
  'quotes/updateQuote',
  async ({ id, ...quoteData }: QuoteFormData & { id: number }, { rejectWithValue }) => {
    try {
      const response = await axios.put(`/api/quotes/${id}`, quoteData);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update quote');
    }
  }
);

export const deleteQuote = createAsyncThunk(
  'quotes/deleteQuote',
  async (id: number, { rejectWithValue }) => {
    try {
      await axios.delete(`/api/quotes/${id}`);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete quote');
    }
  }
);

export const toggleFavorite = createAsyncThunk(
  'quotes/toggleFavorite',
  async (id: number, { rejectWithValue }) => {
    try {
      const response = await axios.post(`/api/quotes/${id}/favorite`);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to toggle favorite');
    }
  }
);

const quotesSlice = createSlice({
  name: 'quotes',
  initialState,
  reducers: {
    setSelectedQuote: (state, action: PayloadAction<Quote | null>) => {
      state.selectedQuote = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch quotes
    builder.addCase(fetchQuotes.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(fetchQuotes.fulfilled, (state, action) => {
      state.isLoading = false;
      state.quotes = action.payload;
    });
    builder.addCase(fetchQuotes.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });

    // Add quote
    builder.addCase(addQuote.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(addQuote.fulfilled, (state, action) => {
      state.isLoading = false;
      state.quotes.push(action.payload);
    });
    builder.addCase(addQuote.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });

    // Update quote
    builder.addCase(updateQuote.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(updateQuote.fulfilled, (state, action) => {
      state.isLoading = false;
      const index = state.quotes.findIndex(quote => quote.id === action.payload.id);
      if (index !== -1) {
        state.quotes[index] = action.payload;
      }
      state.selectedQuote = null;
    });
    builder.addCase(updateQuote.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });

    // Delete quote
    builder.addCase(deleteQuote.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(deleteQuote.fulfilled, (state, action) => {
      state.isLoading = false;
      state.quotes = state.quotes.filter(quote => quote.id !== action.payload);
    });
    builder.addCase(deleteQuote.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });

    // Toggle favorite
    builder.addCase(toggleFavorite.fulfilled, (state, action) => {
      const index = state.quotes.findIndex(quote => quote.id === action.payload.id);
      if (index !== -1) {
        state.quotes[index] = action.payload;
      }
    });
  },
});

export const { setSelectedQuote, clearError } = quotesSlice.actions;

export default quotesSlice.reducer;