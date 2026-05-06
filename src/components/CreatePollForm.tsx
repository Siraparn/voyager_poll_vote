'use client';

import { useState } from 'react';
import { createPoll, validatePollData } from '@/lib/pollManager';
import { Poll } from '@/types';
import QRCodeDisplay from './QRCodeDisplay';
import ShareButtons from './ShareButtons';

export default function CreatePollForm() {
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState(['', '']);
  const [error, setError] = useState('');
  const [createdPoll, setCreatedPoll] = useState<Poll | null>(null);

  const handleAddOption = () => {
    setOptions([...options, '']);
  };

  const handleRemoveOption = (index: number) => {
    if (options.length > 2) {
      const newOptions = options.filter((_, i) => i !== index);
      setOptions(newOptions);
    }
  };

  const handleOptionChange = (index: number, value: string) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!validatePollData(question, options)) {
      setError('Please enter a question and at least 2 options');
      return;
    }

    try {
      const poll = createPoll(question, options);
      setCreatedPoll(poll);
    } catch (err) {
      setError('Failed to create poll. Please try again.');
      console.error(err);
    }
  };

  const handleCreateAnother = () => {
    setQuestion('');
    setOptions(['', '']);
    setCreatedPoll(null);
    setError('');
  };

  if (createdPoll) {
    const pollUrl = `${typeof window !== 'undefined' ? window.location.origin : ''}/poll/${createdPoll.id}`;

    return (
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <div className="text-center mb-6">
          <div className="text-4xl mb-4">🎉</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Poll Created!</h2>
          <p className="text-gray-600">Share your poll with others</p>
        </div>

        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-2">{createdPoll.question}</h3>
          <ul className="list-disc list-inside text-gray-600">
            {createdPoll.options.map(option => (
              <li key={option.id}>{option.text}</li>
            ))}
          </ul>
        </div>

        <ShareButtons url={pollUrl} />

        <div className="mt-6">
          <QRCodeDisplay url={pollUrl} />
        </div>

        <div className="mt-6 flex gap-4">
          <a
            href={`/poll/${createdPoll.id}`}
            className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors text-center font-medium"
          >
            View Poll
          </a>
          <a
            href={`/results/${createdPoll.id}`}
            className="flex-1 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors text-center font-medium"
          >
            View Results
          </a>
        </div>

        <button
          onClick={handleCreateAnother}
          className="w-full mt-4 bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors font-medium"
        >
          Create Another Poll
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Create a New Poll</h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-6">
          <label htmlFor="question" className="block text-sm font-medium text-gray-700 mb-2">
            Poll Question
          </label>
          <input
            type="text"
            id="question"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="What's your question?"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Options
          </label>
          {options.map((option, index) => (
            <div key={index} className="flex gap-2 mb-3">
              <input
                type="text"
                value={option}
                onChange={(e) => handleOptionChange(index, e.target.value)}
                placeholder={`Option ${index + 1}`}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              {options.length > 2 && (
                <button
                  type="button"
                  onClick={() => handleRemoveOption(index)}
                  className="px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                >
                  Remove
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={handleAddOption}
            className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
          >
            + Add Option
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        <button
          type="submit"
          className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          Create Poll
        </button>
      </form>
    </div>
  );
}
