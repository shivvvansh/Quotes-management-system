import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchQuotes, deleteQuote } from '../store/slices/quotesSlice';
import { RootState } from '../store';
import { useQuotes } from '../hooks/useQuotes';
import QuoteForm from '../components/quotes/QuoteForm';
import QuoteItem from '../components/quotes/QuoteItem';
import Loader from '../components/common/Loader';
import Button from '../components/common/Button';

const QuoteManager: React.FC = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state: RootState) => state.auth);
  const { quotes, isLoading, error } = useQuotes();
  const [showFavorites, setShowFavorites] = useState(false);

  React.useEffect(() => {
    dispatch(fetchQuotes());
  }, [dispatch]);

  const handleDelete = (id: string) => {
    dispatch(deleteQuote(id));
  };

  // Admin can see all quotes, regular users only see their own
  const isAdmin = user?.role === 'admin';

  if (isLoading && quotes.length === 0) {
    return <Loader className="my-12" />;
  }

  const filteredQuotes = showFavorites
    ? quotes.filter(quote => quote.isFavorite)
    : quotes;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Manage Quotes</h1>

      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Add or Edit Quote</h2>
        <QuoteForm />
      </div>

      <div className="mb-6">
        <Button
          onClick={() => setShowFavorites(!showFavorites)}
          variant={showFavorites ? 'primary' : 'secondary'}
        >
          {showFavorites ? 'Showing Favorites' : 'Show Favorites'}
        </Button>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-6">
          <span className="block sm:inline">{error}</span>
        </div>
      )}

      <div className="space-y-4">
        {filteredQuotes.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            {showFavorites ? 'No favorite quotes yet.' : 'No quotes available. Add your first quote!'}
          </p>
        ) : (
          filteredQuotes.map(quote => (
            <QuoteItem key={quote.id} quote={quote} onDelete={handleDelete} />
          ))
        )}
      </div>
    </div>
  );
};

export default QuoteManager;