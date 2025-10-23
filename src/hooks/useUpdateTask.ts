import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateTaskAPI } from "../api/tasks.api";
import type { UpdateTaskDto } from "../types/task.type";

export const useUpdateTask = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["tasks"],
    mutationFn: ({ taskId, payload }: { taskId: string; payload: UpdateTaskDto }) => updateTaskAPI(taskId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
    onError: (error) => {
      console.log("updateTasks mutation error: ", error);
    },
  });
};
