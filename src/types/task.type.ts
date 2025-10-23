export enum Status {
  PENDING = "pending",
  DONE = "done",
}

export interface Tasks {
  id: string;
  title: string;
  description: string;
  status: Status;
  created_at: string;
  updated_at: string;
}

export type CreateTaskDto = Omit<Tasks, "id" | "created_at" | "updated_at">;

export type UpdateTaskDto = Partial<Tasks>;
