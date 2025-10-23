import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createTaskAPI } from "../api/tasks.api";
import type { CreateTaskDto } from "../types/task.type";
import type { Tasks } from "../types/task.type";

export const useCreateTask = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["tasks"],
    mutationFn: (payload: CreateTaskDto) => createTaskAPI(payload),
    onSuccess: (newTask) => {
      queryClient.setQueryData(["tasks"], (oldTasks: Tasks[] = []) => [newTask, ...oldTasks]);
    },
    onError: (error) => {
      console.log("create task mutation error: ", error);
    },
  });
};
