'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Poll } from '@/types';
import { getPollById, hasUserVoted } from '@/lib/storage';
import VoteForm from '@/components/VoteForm';
import QRCodeDisplay from '@/components/QRCodeDisplay';
import ShareButtons from '@/components/ShareButtons';

export default function PollPageClient() {
  const params = useParams();
  const pollId = params.id as string;
  const [poll, setPoll] = useState<Poll | null>(null);
  const [voted, setVoted] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (pollId) {
      const pollData = getPollById(pollId);
      setPoll(pollData);
      setVoted(hasUserVoted(pollId));
    }
  }, [pollId]);

  if (!mounted) {
    return (
      <div className="max-w-2xl mx-auto text-center py-12">
        <div className="animate-pulse">Loading...</div>
      </div>
    );
  }

  if (!poll) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-red-50 border border-red-200 rounded-lg p-8 text-center">
          <div className="text-4xl mb-4">❌</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Poll Not Found</h2>
          <p className="text-gray-600 mb-6">
            This poll doesn't exist or has been deleted.
          </p>
          <a
            href="/"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Create a New Poll
          </a>
        </div>
      </div>
    );
  }

  const pollUrl = typeof window !== 'undefined' ? window.location.href : '';

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <VoteForm poll={poll} hasVoted={voted} />

      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Share this poll</h3>
        <ShareButtons url={pollUrl} />
      </div>

      <QRCodeDisplay url={pollUrl} />

      <div className="text-center">
        <a
          href={`/results/${pollId}`}
          className="inline-block text-blue-600 hover:text-blue-700 underline"
        >
          View Results
        </a>
      </div>
    </div>
  );
}
