import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../../store';
import { fetchQuotes } from '../../store/slices/quotesSlice';
import QuoteItem from './QuoteItem';
import Loader from '../common/Loader';

const QuoteList: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { quotes, isLoading, error } = useSelector((state: RootState) => state.quotes);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterFavorites, setFilterFavorites] = useState(false);

  useEffect(() => {
    dispatch(fetchQuotes());
  }, [dispatch]);

  const filteredQuotes = quotes.filter(quote => {
    // Filter by search term
    const matchesSearch = 
      quote.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
      quote.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (quote.source && quote.source.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (quote.tags && quote.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())));
    
    // Filter by favorites
    const matchesFavorites = filterFavorites ? quote.isFavorite : true;
    
    return matchesSearch && matchesFavorites;
  });

  if (isLoading && quotes.length === 0) {
    return <Loader className="my-8" />;
  }

  if (error) {
    return <div className="text-red-600 p-4 bg-red-100 rounded my-4">{error}</div>;
  }

  return (
    <div>
      <div className="mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-auto">
          <input
            type="text"
            placeholder="Search quotes..."
            className="input pl-10 w-full"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
        
        <div className="flex items-center">
          <input
            type="checkbox"
            id="favorite-filter"
            className="h-4 w-4 text-primary-600 border-gray-300 rounded"
            checked={filterFavorites}
            onChange={() => setFilterFavorites(!filterFavorites)}
          />
          <label htmlFor="favorite-filter" className="ml-2 text-gray-700">
            Show favorites only
          </label>
        </div>
      </div>
      
      {filteredQuotes.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          {quotes.length === 0 ? 'No quotes available. Add your first quote!' : 'No quotes match your filters.'}
        </div>
      ) : (
        filteredQuotes.map(quote => (
          <QuoteItem key={quote.id} quote={quote} />
        ))
      )}
    </div>
  );
};

export default QuoteList;