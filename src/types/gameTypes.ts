export interface Question {
  id: string;
  questionText: string;
  options: string[];
  correctAnswerIndex: number;
  level: number;
  points: number;
}

export interface Profile {
  id: string;
  username: string;
  total_score: number;
  current_level: number;
  created_at: string;
  updated_at: string;
}
