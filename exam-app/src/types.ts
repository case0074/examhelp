export type QuestionType = 'mc' | 'tf';

export interface Question {
  id: number;
  topic: number;
  topicName: string;
  type: QuestionType;
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ExamState {
  questions: Question[];
  currentIndex: number;
  answers: Map<number, number>; // questionId -> chosen index
  shuffled: boolean;
  filterTopic: number | null; // null = all topics
}
