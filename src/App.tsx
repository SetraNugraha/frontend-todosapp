import { CardTask } from "./components/CardTask";
import { useEffect, useState } from "react";
import { ModalCreateTask } from "./components/ModalCreateTask";
import { useGetTasks } from "./hooks/useGetTasks";
import { CardCount } from "./components/CardCount";
import type { Tasks } from "./types/task.type";
import { ButtonFilter } from "./components/ButtonFilter";
import { ModalUpdateTask } from "./components/ModalUpdateTask";

export default function App() {
  const { data: tasks, isLoading } = useGetTasks();
  const [filterActive, setFilterActive] = useState<"all" | "pending" | "done">("all");
  const [filteredTasks, setFilteredTasks] = useState<Tasks[]>([]);
  const [modalCreate, setModalCreate] = useState<boolean>(false);

  const totalPending = tasks?.filter((task) => task.status === "pending").length;
  const totalDone = tasks?.filter((task) => task.status === "done").length;

  useEffect(() => {
    if (!tasks) return;
    const filter = filterActive === "all" ? tasks : tasks.filter((task) => task.status === filterActive);
    setFilteredTasks(filter);
  }, [tasks, filterActive]);

  return (
    <section className="relative h-screen w-screen flex flex-0 items-center justify-center">
      <div className="size-180 bg-slate-200 p-5">
        {/* Header */}
        <div className="flex flex-col items-center justify-center gap-y-1">
          <h1 className="text-3xl font-bold text-center tracking-wide">To-Do List Manager</h1>
          <p className="tracking-wide">Organize your tasks efficiently</p>
        </div>

        {/* Count Tasks */}
        <div className="mt-5 h-20">
          {/* Card Count */}
          <div className="w-full h-full flex items-center justify-between gap-x-3">
            <CardCount total={tasks?.length} title="Total Tasks" />
            <CardCount total={totalDone} title="done" />
            <CardCount total={totalPending} title="pending" />
          </div>
        </div>

        {/* Filter & Create */}
        <div className="mt-5 w-full flex item-center justify-between">
          <div className="flex items-center gap-x-3">
            <ButtonFilter label="all" isActive={filterActive === "all"} onClick={() => setFilterActive("all")} />
            <ButtonFilter label="pending" isActive={filterActive === "pending"} onClick={() => setFilterActive("pending")} />
            <ButtonFilter label="done" isActive={filterActive === "done"} onClick={() => setFilterActive("done")} />
          </div>
          <button
            onClick={() => setModalCreate(true)}
            className="py-1.5 px-5 bg-blue-500 text-white rounded-lg font-semibold cursor-pointer hover:brightness-70"
          >
            + Add Task
          </button>
        </div>

        {/* Display Tasks */}
        <div className=" max-h-[430px] my-5 py-5 flex flex-col gap-y-3 overflow-y-auto scrollbar-hide">
          {isLoading ? (
            <div className="text-center font-semibold italic text-xl text-slate-500 mt-5">
              <p>Loading, please wait ....</p>
            </div>
          ) : filteredTasks.length === 0 ? (
            <div className="text-center font-semibold italic text-xl text-slate-500 mt-5">
              <p>Tasks not found</p>
            </div>
          ) : (
            filteredTasks?.map((task, index) => <CardTask key={index} task={task} />)
          )}
        </div>
      </div>

      {/* Modal Create New Task */}
      {modalCreate && <ModalCreateTask onClose={() => setModalCreate(false)} />}
    </section>
  );
}
