import { axiosInstance } from "../lib/axios";
import type { CreateTaskDto, Tasks, UpdateTaskDto } from "../types/task.type";

export const getAllTasksAPI = async (): Promise<Tasks[]> => {
  const res = await axiosInstance.get("/tasks");
  return res.data.data;
};

export const createTaskAPI = async (payload: CreateTaskDto) => {
  const res = await axiosInstance.post("/tasks", payload);
  return res.data.data;
};

export const toggleStatusAPI = async (taskId: string) => {
  const res = await axiosInstance.put(`/tasks/${taskId}`);
  return res.data.data;
};

export const updateTaskAPI = async (taskId: string, payload: UpdateTaskDto) => {
  const res = await axiosInstance.patch(`/tasks/${taskId}`, payload);
  return res.data.data;
};

export const deleteTaskAPI = async (taskId: string) => {
  const res = await axiosInstance.delete(`/tasks/${taskId}`);
  return res.data;
};
