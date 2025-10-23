import type React from "react";
import { MdOutlineClose } from "react-icons/md";
import { Status } from "../types/task.type";
import type { FormEvent, ChangeEvent } from "react";
import { getErrorField } from "../utils/getErrorsField";

interface ModalHeader {
  title: string;
  onClick: () => void;
  disabled: boolean;
}

interface ModalBody {
  onClick: () => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  value: any;
  disabled: boolean;
  hasError?: {
    field: string | null;
    message: string | null;
  }[];
}

const Modal = ({ children }: { children: React.ReactNode }) => {
  return (
    <section className="fixed z-50 inset-0 flex items-center justify-center bg-black/70">
      <div className=" w-[450px] bg-white p-5 rounded-xl">{children}</div>
    </section>
  );
};

const Header = ({ title, onClick, disabled }: ModalHeader) => {
  return (
    <div className="flex items-center justify-between">
      <h1 className="text-2xl font-bold">{title}</h1>
      <button onClick={onClick} disabled={disabled} className="p-2 cursor-pointer hover:rounded-full hover:bg-slate-300 disabled:cursor-not-allowed">
        <MdOutlineClose className="size-5 text-slate-500" />
      </button>
    </div>
  );
};

const Body = ({ onClick, onSubmit, onChange, disabled, value, hasError }: ModalBody) => {
  const titleError = getErrorField("title", hasError);
  const descriptionError = getErrorField("description", hasError);

  return (
    <form onSubmit={onSubmit} className="mt-5">
      <fieldset disabled={disabled} className="flex flex-col gap-y-5">
        {/* Title */}
        <div className="flex flex-col gap-y-1">
          <label htmlFor="title" className="ml-1 font-semibold text-slate-700 after:content-['*'] after:text-red-500">
            Title
          </label>
          <input
            type="text"
            id="title"
            name="title"
            placeholder="Enter task title"
            className={`h-8 w-full ring-1  rounded-lg px-5 placeholder:text-slate-500 placeholder:text-sm ${
              titleError ? "ring-red-500" : "ring-slate-300"
            }`}
            value={value.title}
            onChange={onChange}
          />

          {titleError && <span className="ml-2 text-sm text-red-500">{titleError?.message}</span>}
        </div>

        {/* Description */}
        <div className="flex flex-col gap-y-1">
          <label htmlFor="description" className="ml-1 font-semibold text-slate-700 after:content-['*'] after:text-red-500">
            Description
          </label>
          <textarea
            name="description"
            id="desxcription"
            placeholder="Enter task description"
            rows={5}
            className={`w-full ring-1 rounded-lg px-5 py-3 placeholder:text-slate-500 placeholder:text-sm ${
              descriptionError ? "ring-red-500" : "ring-slate-300 "
            }`}
            value={value.description}
            onChange={onChange}
          ></textarea>

          {descriptionError?.field === "description" && <span className="ml-2 text-sm text-red-500">{descriptionError?.message}</span>}
        </div>

        {/* Status */}
        <div className="flex flex-col gap-y-1">
          <label htmlFor="status" className="ml-1 font-semibold text-slate-700">
            Status
          </label>
          <select
            name="status"
            id="status"
            className="w-full h-8 px-3 ring-1 ring-slate-300 rounded-lg font-semibold text-slate-700"
            value={value.status}
            onChange={onChange}
          >
            <option value={Status.PENDING}>Pending</option>
            <option value={Status.DONE}>Complete</option>
          </select>
        </div>

        {/* Button */}
        <div className="flex items-center justify-between gap-x-5 mt-7">
          <button
            onClick={onClick}
            className="w-full py-2 cursor-pointer rounded-lg ring-1 ring-slate-400 font-semibold hover:outline-none hover:bg-black hover:text-white transition-all duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed disabled:text-white"
          >
            Cancel
          </button>
          <button className="w-full py-2 cursor-pointer rounded-lg  bg-blue-500 text-white font-semibold hover:outline-none hover:ring-2 hover:ring-blue-500 hover:bg-white hover:text-blue-500 transition-all duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed disabled:text-white">
            Submit
          </button>
        </div>
      </fieldset>
    </form>
  );
};

Modal.Header = Header;
Modal.Body = Body;

export default Modal;
