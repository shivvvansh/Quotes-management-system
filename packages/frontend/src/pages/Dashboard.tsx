import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import QuoteList from '../components/quotes/QuoteList';
import QuoteForm from '../components/quotes/QuoteForm';
import Button from '../components/common/Button';

const Dashboard: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const [showForm, setShowForm] = useState(false);
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Quote Dashboard</h1>
        <div>
          <Button 
            onClick={() => setShowForm(!showForm)}
            variant={showForm ? 'secondary' : 'primary'}
          >
            {showForm ? 'Hide Form' : 'Add New Quote'}
          </Button>
        </div>
      </div>
      
      {user && (
        <div className="mb-6 bg-primary-50 border border-primary-100 p-4 rounded-lg">
          <p className="text-primary-800">
            Welcome, <span className="font-semibold">{user.username}</span>!
            You're logged in as <span className="font-semibold">{user.role}</span>.
          </p>
        </div>
      )}
      
      {showForm && <QuoteForm />}
      
      <div className="mt-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Your Quotes Collection</h2>
        <QuoteList />
      </div>
    </div>
  );
};

export default Dashboard;