// src/components/Card.tsx
type Props = {
  title: string;
  value: number;
  color?: "blue" | "green" | "orange" | "red";
};

const colors = {
  blue: "bg-blue-100 text-blue-700",
  green: "bg-green-100 text-green-700",
  orange: "bg-orange-100 text-orange-700",
  red: "bg-red-100 text-red-700",
};

export default function Card({ title, value, color = "blue" }: Props) {
  return (
    <div className="bg-white rounded-xl shadow p-6 flex flex-col items-start">
      <p className="text-gray-500">{title}</p>
      <p className={`mt-2 text-3xl font-bold ${colors[color]}`}>{value}</p>
    </div>
  );
}
