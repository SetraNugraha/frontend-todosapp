import { IoTrashOutline } from "react-icons/io5";
import { LuPencil } from "react-icons/lu";
import { Status, type Tasks } from "../types/task.type";
import { useDeleteTask } from "../hooks/useDeleteTask";
import { useToggleStatus } from "../hooks/useToggleStatus";
import { useState } from "react";
import { ModalUpdateTask } from "./ModalUpdateTask";

export const CardTask = ({ task }: { task: Tasks }) => {
  const { mutate: deleteTask } = useDeleteTask();
  const { mutate: toggleStatus } = useToggleStatus();
  const [modalUpdate, setModalUpdate] = useState<boolean>(false);
  const [selectedTask, setSelectedTask] = useState<Tasks | null>(null);

  const handleDeleteTask = (taskId: string | undefined) => {
    const isConfirm = confirm("are you sure want to delete task ?");
    if (!taskId) return alert("task id not found");

    if (isConfirm) {
      deleteTask(taskId, {
        onSuccess: () => {
          alert("delete task success");
        },
      });
    } else {
      alert("delete task cancelled");
    }
  };

  const handleToggleStatus = (taskId: string | undefined) => {
    if (!taskId) return alert("task id not found");
    toggleStatus(taskId);
  };

  const handleModalUpdateTask = (task: Tasks) => {
    setModalUpdate(true);
    setSelectedTask(task);
  };

  return (
    <>
      <div
        className={`p-5 w-full bg-white flex items-start justify-between rounded-lg border-l-5 ${
          task.status === "done" ? "border-green-500" : "border-amber-500"
        }`}
      >
        <div className="w-[85%] flex gap-x-5">
          {/* Input Check */}
          <input
            type="checkbox"
            className="size-5 mt-0.5 cursor-pointer accent-green-500"
            checked={task.status === Status.DONE}
            onChange={() => handleToggleStatus(task?.id)}
          />

          {/* Display Text */}
          <div className="flex flex-col items-start gap-y-3 -mt-1">
            <div>
              <h1 className={`text-lg font-semibold ${task.status === Status.DONE && "line-through text-slate-400"}`}>{task.title}</h1>
              <p className="text-slate-500 text-sm">{task.description}</p>
            </div>
            <p
              className={`-ml-1  text-xs font-semibold px-2 py-1 rounded-2xl ${
                task.status === "done" ? "bg-green-200 text-green-800" : "bg-orange-200 text-amber-800"
              }`}
            >
              {task.status === "done" ? "complete" : "pending"}
            </p>
          </div>
        </div>

        {/* Button Action */}
        <div className="flex items-center gap-x-5">
          {/* UPDATE */}
          <button onClick={() => handleModalUpdateTask(task)} className="cursor-pointer p-2 hover:rounded-full hover:bg-slate-200">
            <LuPencil className="text-blue-500 size-5" />
          </button>
          {/* DELETE */}
          <button onClick={() => handleDeleteTask(task?.id)} className="cursor-pointer p-2 hover:rounded-full hover:bg-slate-200">
            <IoTrashOutline className="text-red-500 size-5" />
          </button>
        </div>
      </div>

      {modalUpdate && <ModalUpdateTask task={selectedTask} onClose={() => setModalUpdate(false)} />}
    </>
  );
};
