import React, { useState } from "react";
import { useCreateTask } from "../hooks/useCreateTask";
import Modal from "./Modal";
import { Status, type CreateTaskDto } from "../types/task.type";
import { AxiosError } from "axios";
import type { hasError } from "../utils/getErrorsField";

interface Props {
  onClose: () => void;
}

export const ModalCreateTask = ({ onClose }: Props) => {
  const { mutate: createTask, isPending } = useCreateTask();
  const [payload, setPayload] = useState<CreateTaskDto>({
    title: "",
    description: "",
    status: Status.PENDING,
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

  const handleCreateTask = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    createTask(payload, {
      onSuccess: () => {
        setPayload({
          title: "",
          description: "",
          status: Status.PENDING,
        });

        alert("Tasks created");
        onClose();
      },
      onError: (error) => {
        if (error instanceof AxiosError) {
          const errors = error.response?.data?.errors;
          setHasError(errors);
        }
      },
    });
  };

  return (
    <Modal>
      <Modal.Header title="Add New Task" onClick={onClose} disabled={false} />
      <Modal.Body
        onClick={onClose}
        onChange={(e) => handleChange(e)}
        onSubmit={(e: any) => handleCreateTask(e)}
        hasError={hasError}
        disabled={isPending}
        value={payload}
      />
    </Modal>
  );
};
