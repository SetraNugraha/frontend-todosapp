import { useState } from "react";
import { useUpdateTask } from "../hooks/useUpdateTask";
import Modal from "./Modal";
import type { Tasks, UpdateTaskDto } from "../types/task.type";
import type { hasError } from "../utils/getErrorsField";
import type { Status } from "../types/task.type";
import { AxiosError } from "axios";

interface Props {
  onClose: () => void;
  task: Tasks | null;
}

export const ModalUpdateTask = ({ onClose, task }: Props) => {
  const { mutate: updateTask, isPending } = useUpdateTask();
  const [payload, setPayload] = useState<UpdateTaskDto>({
    title: task?.title,
    description: task?.description,
    status: task?.status,
  });

  // Error State
  const [hasError, setHasError] = useState<hasError[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;

    setPayload((prev) => ({
      ...prev,
      [name]: name === "status" ? (value as Status) : value,
    }));
  };

  const handleUpdateTask = (e: React.FormEvent<HTMLFormElement>) => {
    if (!task?.id) return;
    e.preventDefault();

    updateTask(
      { taskId: task?.id, payload },
      {
        onSuccess: () => {
          setPayload({});
          alert("update task success");
          onClose();
        },
        onError: (error) => {
          setPayload({});
          if (error instanceof AxiosError) {
            const errors = error.response?.data.errors;
            if (errors) {
              setHasError(errors);
            }

            if (error.response?.status === 404) {
              return alert(error.response?.data?.message);
            }
          }
        },
      }
    );
  };

  return (
    <Modal>
      <Modal.Header onClick={onClose} title="Update Task" disabled={isPending} />
      <Modal.Body
        value={payload}
        onClick={onClose}
        onChange={handleChange}
        onSubmit={handleUpdateTask}
        hasError={hasError}
        disabled={isPending}
      />
    </Modal>
  );
};
