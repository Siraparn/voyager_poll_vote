import { Poll, UserVoteRecord } from '@/types';

const POLLS_KEY = 'polls';
const USER_VOTES_KEY = 'userVotes';

// Check if we're running in the browser
const isBrowser = typeof window !== 'undefined';

export const getPolls = (): Poll[] => {
  if (!isBrowser) return [];

  try {
    const pollsJson = localStorage.getItem(POLLS_KEY);
    return pollsJson ? JSON.parse(pollsJson) : [];
  } catch (error) {
    console.error('Error reading polls from localStorage:', error);
    return [];
  }
};

export const savePoll = (poll: Poll): void => {
  if (!isBrowser) return;

  try {
    const polls = getPolls();
    polls.push(poll);
    localStorage.setItem(POLLS_KEY, JSON.stringify(polls));
  } catch (error) {
    console.error('Error saving poll to localStorage:', error);
    throw new Error('Failed to save poll');
  }
};

export const getPollById = (id: string): Poll | null => {
  if (!isBrowser) return null;

  try {
    const polls = getPolls();
    return polls.find(poll => poll.id === id) || null;
  } catch (error) {
    console.error('Error getting poll by ID:', error);
    return null;
  }
};

export const updatePoll = (updatedPoll: Poll): void => {
  if (!isBrowser) return;

  try {
    const polls = getPolls();
    const index = polls.findIndex(poll => poll.id === updatedPoll.id);

    if (index !== -1) {
      polls[index] = updatedPoll;
      localStorage.setItem(POLLS_KEY, JSON.stringify(polls));
    }
  } catch (error) {
    console.error('Error updating poll:', error);
    throw new Error('Failed to update poll');
  }
};

export const getUserVotes = (): UserVoteRecord => {
  if (!isBrowser) return {};

  try {
    const votesJson = localStorage.getItem(USER_VOTES_KEY);
    return votesJson ? JSON.parse(votesJson) : {};
  } catch (error) {
    console.error('Error reading user votes from localStorage:', error);
    return {};
  }
};

export const recordUserVote = (pollId: string, optionId: string): void => {
  if (!isBrowser) return;

  try {
    const userVotes = getUserVotes();
    userVotes[pollId] = {
      optionId,
      timestamp: new Date().toISOString()
    };
    localStorage.setItem(USER_VOTES_KEY, JSON.stringify(userVotes));
  } catch (error) {
    console.error('Error recording user vote:', error);
    throw new Error('Failed to record vote');
  }
};

export const hasUserVoted = (pollId: string): boolean => {
  if (!isBrowser) return false;

  try {
    const userVotes = getUserVotes();
    return pollId in userVotes;
  } catch (error) {
    console.error('Error checking user vote status:', error);
    return false;
  }
};
