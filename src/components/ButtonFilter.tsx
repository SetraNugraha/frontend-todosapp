interface Props {
  label: "all" | "pending" | "done";
  isActive: boolean;
  onClick: () => void;
}

export const ButtonFilter = ({ label, isActive, onClick }: Props) => {
  return (
    <button
      onClick={onClick}
      className={`py-1.5 px-3.5 cursor-pointer  font-semibold rounded-lg hover:bg-blue-500 hover:text-white transition-all duration-200 ${
        isActive ? "bg-blue-500 text-white" : "bg-white text-black"
      }`}
    >
      {label}
    </button>
  );
};
