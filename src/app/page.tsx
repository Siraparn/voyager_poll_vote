'use client';

import CreatePollForm from '@/components/CreatePollForm';

export default function Home() {
  return (
    <div>
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Create Your Online Poll
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Create polls, share via QR code, and get instant results. No sign-up required!
        </p>
      </div>

      <CreatePollForm />

      <div className="mt-16 grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <div className="text-4xl mb-3">📝</div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Create Poll</h3>
          <p className="text-gray-600 text-sm">
            Add your question and options in seconds
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <div className="text-4xl mb-3">📱</div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Share QR Code</h3>
          <p className="text-gray-600 text-sm">
            Share your poll via QR code or link
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <div className="text-4xl mb-3">📊</div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">View Results</h3>
          <p className="text-gray-600 text-sm">
            See real-time results with charts
          </p>
        </div>
      </div>
    </div>
  );
}
