import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../store';
import { fetchQuotes, addQuote, updateQuote, deleteQuote, toggleFavorite, setSelectedQuote } from '../store/slices/quotesSlice';
import { Quote, QuoteFormData } from '../types';

export const useQuotes = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { quotes, selectedQuote, isLoading, error } = useSelector((state: RootState) => state.quotes);
  
  // Load quotes on first render
  useEffect(() => {
    dispatch(fetchQuotes());
  }, [dispatch]);
  
  // CRUD operations
  const createQuote = (quoteData: QuoteFormData) => dispatch(addQuote(quoteData));
  const editQuote = (id: number, quoteData: QuoteFormData) => dispatch(updateQuote({ id, ...quoteData }));
  const removeQuote = (id: number) => dispatch(deleteQuote(id));
  const favoriteQuote = (id: number) => dispatch(toggleFavorite(id));
  const selectQuote = (quote: Quote | null) => dispatch(setSelectedQuote(quote));
  
  // Filter helpers
  const getFavoriteQuotes = () => quotes.filter(quote => quote.isFavorite);
  
  return {
    quotes,
    selectedQuote,
    isLoading,
    error,
    createQuote,
    editQuote,
    removeQuote,
    favoriteQuote,
    selectQuote,
    getFavoriteQuotes
  };
};