import { nanoid } from 'nanoid';

export const generatePollId = (): string => {
  return nanoid(10);
};

export const generateOptionId = (): string => {
  return nanoid(8);
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const calculatePercentage = (votes: number, total: number): number => {
  if (total === 0) return 0;
  return Math.round((votes / total) * 100);
};
