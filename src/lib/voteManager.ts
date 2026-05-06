import { Poll } from '@/types';
import { getPollById, updatePoll, hasUserVoted, recordUserVote } from './storage';
import { calculatePercentage } from './utils';

export interface VoteResult {
  success: boolean;
  message: string;
  poll?: Poll;
}

export interface PollResults {
  poll: Poll;
  percentages: { [optionId: string]: number };
}

export const submitVote = (pollId: string, optionId: string): VoteResult => {
  // Check if user has already voted
  if (hasUserVoted(pollId)) {
    return {
      success: false,
      message: 'You have already voted on this poll'
    };
  }

  // Get the poll
  const poll = getPollById(pollId);
  if (!poll) {
    return {
      success: false,
      message: 'Poll not found'
    };
  }

  // Find the option
  const optionIndex = poll.options.findIndex(opt => opt.id === optionId);
  if (optionIndex === -1) {
    return {
      success: false,
      message: 'Invalid option'
    };
  }

  // Update the vote count
  poll.options[optionIndex].votes += 1;
  poll.totalVotes += 1;

  // Save the updated poll
  updatePoll(poll);

  // Record the user's vote
  recordUserVote(pollId, optionId);

  return {
    success: true,
    message: 'Vote recorded successfully',
    poll
  };
};

export const getResults = (pollId: string): PollResults | null => {
  const poll = getPollById(pollId);
  if (!poll) {
    return null;
  }

  const percentages: { [optionId: string]: number } = {};
  poll.options.forEach(option => {
    percentages[option.id] = calculatePercentage(option.votes, poll.totalVotes);
  });

  return {
    poll,
    percentages
  };
};
