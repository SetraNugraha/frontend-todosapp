interface Props {
  total?: number;
  title: string;
}

export const CardCount = ({ total, title }: Props) => {
  return (
    <div
      className={`text-start h-full w-1/3 rounded-lg bg-white px-5 py-2 border-l-5 ${
        title === "total" ? "border-blue-500" : title === "done" ? "border-green-500" : "border-amber-500"
      }`}
    >
      <h1 className="text-2xl font-bold">{total}</h1>
      <p className="capitalize">{title === "done" ? "complete" : title}</p>
    </div>
  );
};
