import { useQuery } from "@tanstack/react-query";
import { getAllTasksAPI } from "../api/tasks.api";

export const useGetTasks = () => {
  return useQuery({
    queryKey: ["tasks"],
    queryFn: getAllTasksAPI,
  });
};
