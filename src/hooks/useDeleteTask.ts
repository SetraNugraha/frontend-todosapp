import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTaskAPI } from "../api/tasks.api";

export const useDeleteTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["tasks"],
    mutationFn: (taskId: string) => deleteTaskAPI(taskId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
    onError: (error) => {
      console.log("deleteTask mutation error: ", error);
    },
  });
};
