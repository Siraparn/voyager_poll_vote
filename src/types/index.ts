export interface PollOption {
  id: string;
  text: string;
  votes: number;
}

export interface Poll {
  id: string;
  question: string;
  options: PollOption[];
  createdAt: string;
  totalVotes: number;
}

export interface UserVoteRecord {
  [pollId: string]: {
    optionId: string;
    timestamp: string;
  };
}
