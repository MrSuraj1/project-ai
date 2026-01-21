import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function BarGraph() {
  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May"],
    datasets: [
      {
        label: "Income",
        data: [12000, 15000, 10000, 18000, 14000],
        backgroundColor: "rgba(59, 130, 246, 0.7)", // blue
      },
      {
        label: "Expense",
        data: [8000, 9000, 7000, 11000, 9000],
        backgroundColor: "rgba(239, 68, 68, 0.7)", // red
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: {
        display: true,
        text: "Monthly Income vs Expense",
      },
    },
  };

  return (<>
  
  
  <div className="w-[900px] h-[350px] justify-center items-center border-[2px] border-gray-300  rounded-lg ml-7 p-4" > 
  <Bar data={data} options={options}  className="h-50 " />;
  </div>

  </>)
}
