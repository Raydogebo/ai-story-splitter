
export interface Task {
  title: string;
  complexity: number;
}

export interface SplitResult {
  epic: string;
  tasks: Task[];
}

export interface SplitStoryRequest {
  story: string;
}

export interface SplitStoryResponse {
  success: boolean;
  data?: SplitResult;
  error?: string;
}
