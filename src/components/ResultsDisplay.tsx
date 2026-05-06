'use client';

import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { getResults } from '@/lib/voteManager';
import { PollResults } from '@/lib/voteManager';

interface ResultsDisplayProps {
  pollId: string;
}

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

export default function ResultsDisplay({ pollId }: ResultsDisplayProps) {
  const [results, setResults] = useState<PollResults | null>(null);
  const [mounted, setMounted] = useState(false);

  const loadResults = () => {
    const pollResults = getResults(pollId);
    setResults(pollResults);
  };

  useEffect(() => {
    setMounted(true);
    loadResults();

    // Auto-refresh every 5 seconds
    const interval = setInterval(() => {
      loadResults();
    }, 5000);

    return () => clearInterval(interval);
  }, [pollId]);

  if (!mounted) {
    return <div className="text-center py-8">Loading...</div>;
  }

  if (!results) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
        <p className="text-red-700">Poll not found</p>
      </div>
    );
  }

  const chartData = results.poll.options.map((option) => ({
    name: option.text,
    votes: option.votes,
    percentage: results.percentages[option.id]
  }));

  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">{results.poll.question}</h2>
      <p className="text-gray-600 mb-6">Total votes: {results.poll.totalVotes}</p>

      {results.poll.totalVotes > 0 ? (
        <>
          <div className="mb-8 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="votes" fill="#3B82F6">
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-4">
            {results.poll.options.map((option, index) => (
              <div key={option.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-gray-800">{option.text}</span>
                  <span className="text-sm font-semibold" style={{ color: COLORS[index % COLORS.length] }}>
                    {results.percentages[option.id]}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="h-3 rounded-full transition-all duration-500"
                    style={{
                      width: `${results.percentages[option.id]}%`,
                      backgroundColor: COLORS[index % COLORS.length]
                    }}
                  />
                </div>
                <div className="text-sm text-gray-600 mt-1">
                  {option.votes} {option.votes === 1 ? 'vote' : 'votes'}
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="text-center py-8 bg-gray-50 rounded-lg">
          <p className="text-gray-600">No votes yet. Be the first to vote!</p>
          <a
            href={`/poll/${pollId}`}
            className="inline-block mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Vote Now
          </a>
        </div>
      )}

      <div className="mt-6 text-center text-sm text-gray-500">
        Results update automatically every 5 seconds
      </div>
    </div>
  );
}
