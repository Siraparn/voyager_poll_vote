'use client';

import { useParams } from 'next/navigation';
import ResultsDisplay from '@/components/ResultsDisplay';
import QRCodeDisplay from '@/components/QRCodeDisplay';
import ShareButtons from '@/components/ShareButtons';

export default function ResultsPageClient() {
  const params = useParams();
  const pollId = params.id as string;
  const pollUrl = typeof window !== 'undefined'
    ? `${window.location.origin}/poll/${pollId}`
    : '';

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <ResultsDisplay pollId={pollId} />

      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Share this poll</h3>
        <ShareButtons url={pollUrl} />
      </div>

      <QRCodeDisplay url={pollUrl} />

      <div className="flex gap-4 justify-center">
        <a
          href={`/poll/${pollId}`}
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Back to Poll
        </a>
        <a
          href="/"
          className="inline-block bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors"
        >
          Create New Poll
        </a>
      </div>
    </div>
  );
}
