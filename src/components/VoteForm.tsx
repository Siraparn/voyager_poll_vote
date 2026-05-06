'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Poll } from '@/types';
import { submitVote } from '@/lib/voteManager';

interface VoteFormProps {
  poll: Poll;
  hasVoted: boolean;
}

export default function VoteForm({ poll, hasVoted }: VoteFormProps) {
  const router = useRouter();
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!selectedOption) {
      setError('Please select an option');
      return;
    }

    setIsSubmitting(true);

    try {
      const result = submitVote(poll.id, selectedOption);

      if (result.success) {
        router.push(`/results/${poll.id}`);
      } else {
        setError(result.message);
        setIsSubmitting(false);
      }
    } catch (err) {
      setError('Failed to submit vote. Please try again.');
      setIsSubmitting(false);
      console.error(err);
    }
  };

  if (hasVoted) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
        <div className="text-4xl mb-3">✓</div>
        <h3 className="text-xl font-semibold text-gray-800 mb-2">You've Already Voted</h3>
        <p className="text-gray-600 mb-4">You can only vote once per poll</p>
        <a
          href={`/results/${poll.id}`}
          className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          View Results
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">{poll.question}</h2>

      <div className="space-y-3 mb-6">
        {poll.options.map((option) => (
          <label
            key={option.id}
            className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
              selectedOption === option.id
                ? 'border-blue-600 bg-blue-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <input
              type="radio"
              name="poll-option"
              value={option.id}
              checked={selectedOption === option.id}
              onChange={(e) => setSelectedOption(e.target.value)}
              className="w-5 h-5 text-blue-600"
            />
            <span className="ml-3 text-lg">{option.text}</span>
          </label>
        ))}
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting || !selectedOption}
        className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:bg-gray-400 disabled:cursor-not-allowed"
      >
        {isSubmitting ? 'Submitting...' : 'Submit Vote'}
      </button>

      <div className="mt-4 text-center text-sm text-gray-500">
        Total votes: {poll.totalVotes}
      </div>
    </form>
  );
}
