export interface Question {
  id: string;
  topic: string;
  question: string;
  code?: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface DiktatSection {
  title: string;
  points?: string[];
  poinTeori?: Array<{ term: string; desc: string }>;
  formatMemori?: Array<{ formula: string; note: string }>;
  rumus?: Array<{ label: string; formula: string }>;
}

export interface CourseData {
  id: string;
  name: string;
  alias: string;
  icon: string;
  color: string;
  desc: string;
  bankSoal: Record<string, Question[]>;
  moduleNames: Record<string, string>;
  diktat: DiktatSection[];
}
