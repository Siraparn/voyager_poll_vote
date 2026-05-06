import { Poll, PollOption } from '@/types';
import { generatePollId, generateOptionId } from './utils';
import { savePoll, getPolls } from './storage';

export const createPoll = (question: string, optionTexts: string[]): Poll => {
  if (!validatePollData(question, optionTexts)) {
    throw new Error('Invalid poll data');
  }

  const options: PollOption[] = optionTexts.map(text => ({
    id: generateOptionId(),
    text: text.trim(),
    votes: 0
  }));

  const poll: Poll = {
    id: generatePollId(),
    question: question.trim(),
    options,
    createdAt: new Date().toISOString(),
    totalVotes: 0
  };

  savePoll(poll);
  return poll;
};

export const validatePollData = (question: string, options: string[]): boolean => {
  // Question must not be empty
  if (!question || question.trim().length === 0) {
    return false;
  }

  // Must have at least 2 options
  if (!options || options.length < 2) {
    return false;
  }

  // All options must be non-empty
  for (const option of options) {
    if (!option || option.trim().length === 0) {
      return false;
    }
  }

  return true;
};

export const getAllPolls = (): Poll[] => {
  return getPolls();
};
