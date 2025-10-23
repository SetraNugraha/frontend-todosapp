import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toggleStatusAPI } from "../api/tasks.api";
import { Status, type Tasks } from "../types/task.type";

export const useToggleStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["tasks"],
    mutationFn: (taskId: string) => toggleStatusAPI(taskId),
    onMutate: async (taskId) => {
      await queryClient.cancelQueries({ queryKey: ["tasks"] });

      const previousTasks = queryClient.getQueryData<Tasks[]>(["tasks"]);

      queryClient.setQueryData(["tasks"], (oldTasks: Tasks[] = []) =>
        oldTasks.map((task) =>
          task.id === taskId
            ? {
                ...task,
                status: task.status === Status.DONE ? Status.PENDING : Status.DONE,
              }
            : task
        )
      );
      return { previousTasks };
    },
    onError: (err, _, context) => {
      // Rollback
      if (context?.previousTasks) {
        queryClient.setQueryData(["tasks"], context.previousTasks);
      }

      console.error("toggle status error: ", err);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });
};
