export interface Task {
  id: string;
  title: string;
  description: string;
  comments: string;
  createdAt: Date;
}

export interface Column {
  id: string;
  title: string;
  tasks: Task[];
}

export type ColumnType = "todo" | "doing" | "done";
