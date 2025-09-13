import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addQuote, updateQuote, setSelectedQuote } from '../../store/slices/quotesSlice';
import { AppDispatch, RootState } from '../../store';
import Button from '../common/Button';
import Input from '../common/Input';

const QuoteForm: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { selectedQuote, isLoading } = useSelector((state: RootState) => state.quotes);
  
  const [formData, setFormData] = useState({
    text: '',
    author: '',
    source: '',
    tags: ''
  });

  const [errors, setErrors] = useState({
    text: '',
    author: ''
  });

  // Update form when selected quote changes
  useEffect(() => {
    if (selectedQuote) {
      setFormData({
        text: selectedQuote.text,
        author: selectedQuote.author,
        source: selectedQuote.source || '',
        tags: selectedQuote.tags ? selectedQuote.tags.join(', ') : ''
      });
    } else {
      // Reset form when no quote is selected
      setFormData({
        text: '',
        author: '',
        source: '',
        tags: ''
      });
    }
  }, [selectedQuote]);

  const validate = () => {
    const newErrors = {
      text: formData.text.trim() ? '' : 'Quote text is required',
      author: formData.author.trim() ? '' : 'Author is required'
    };
    
    setErrors(newErrors);
    return !Object.values(newErrors).some(error => error);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) return;
    
    const quoteData = {
      text: formData.text.trim(),
      author: formData.author.trim(),
      source: formData.source.trim() || undefined,
      tags: formData.tags ? formData.tags.split(',').map(tag => tag.trim()).filter(Boolean) : undefined
    };
    
    if (selectedQuote) {
      dispatch(updateQuote({ id: selectedQuote.id, ...quoteData }));
    } else {
      dispatch(addQuote(quoteData));
    }
    
    // Reset form after submission
    if (!selectedQuote) {
      setFormData({
        text: '',
        author: '',
        source: '',
        tags: ''
      });
    }
  };

  const handleCancel = () => {
    dispatch(setSelectedQuote(null));
    setFormData({
      text: '',
      author: '',
      source: '',
      tags: ''
    });
  };

  return (
    <div className="card mb-6">
      <h2 className="text-lg font-semibold mb-4">
        {selectedQuote ? 'Edit Quote' : 'Add New Quote'}
      </h2>
      
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="text" className="block text-gray-700 text-sm font-bold mb-2">
            Quote Text*
          </label>
          <textarea
            id="text"
            name="text"
            rows={3}
            className={`input w-full ${errors.text ? 'border-red-500' : ''}`}
            value={formData.text}
            onChange={handleChange}
            placeholder="Enter the quote text"
          />
          {errors.text && (
            <p className="mt-1 text-sm text-red-600">{errors.text}</p>
          )}
        </div>
        
        <Input
          label="Author*"
          name="author"
          value={formData.author}
          onChange={handleChange}
          placeholder="Who said it?"
          error={errors.author}
        />
        
        <Input
          label="Source"
          name="source"
          value={formData.source}
          onChange={handleChange}
          placeholder="Book, speech, movie, etc. (optional)"
        />
        
        <Input
          label="Tags"
          name="tags"
          value={formData.tags}
          onChange={handleChange}
          placeholder="Comma-separated tags (optional)"
        />
        
        <div className="flex justify-end gap-2 mt-6">
          {selectedQuote && (
            <Button 
              type="button" 
              variant="secondary" 
              onClick={handleCancel}
            >
              Cancel
            </Button>
          )}
          
          <Button 
            type="submit" 
            variant="primary"
            isLoading={isLoading}
          >
            {selectedQuote ? 'Update Quote' : 'Add Quote'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default QuoteForm;