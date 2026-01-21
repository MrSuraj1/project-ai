import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function PieGraph() {
  const data = {
    labels: ["Income", "Expense", "Savings"],
    datasets: [
      {
        data: [12000, 8000, 4000],
        backgroundColor: [
          "rgba(34, 197, 94, 0.8)", // green
          "rgba(239, 68, 68, 0.8)", // red
          "rgba(59, 130, 246, 0.8)", // blue
        ],
        borderWidth: 1,
        cutout: "65%", // 🔥 makes center empty
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
      },
      title: {
        display: true,
        text: "Income Distribution",
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const value = context.raw;
            const percentage = ((value / total) * 100).toFixed(1);
            return `${context.label}: ${percentage}%`;
          },
        },
      },
    },
  };

  return (
    <>
      <div className="w-[700px] h-[250px] border-2 rounded-lg flex p-4 gap-6 ml-7 BORDER-2 border-gray-400">
        <div className="justify-start items-start  text-gray-500  ">
         <h2 className="text-lg mb-2 ">  Expanse </h2>
          <p className="flex text-center">
            <span className="hover:bg-amber-400 hover:text-gray-900 rounded-xl pointer-coarse: m-2 p-2 w-14 h-10 bg-amber-50 text-gray-600">
              food{" "}
            </span>
            <span className="hover:bg-amber-400 hover:text-gray-900 m-2 p-2 w-14 h-10 bg-amber-50 text-gray-600 ">
              car{" "}
            </span>
          </p>
          <p className="flex  text-center">
            <span className="rounded-lg hover:bg-amber-400 hover:text-gray-900 m-2 p-2 w-14 h-10 bg-amber-50 text-gray-600">
              Movie
            </span>
            <span className=" hover:bg-amber-400 hover:text-gray-900 m-2 p-2 w-14 h-10 bg-amber-50 text-gray-600">
              other
            </span>
          </p>
        </div>

        <div className="w-[400px] h-[210px] ml-20">
          <Doughnut data={data} options={options} />
        </div>

        <div className="flex flex-col justify-center">
          <h2 className="text-lg font-semibold">Income Distribution</h2>
          <p>Income: 12,000</p>
          <p>Expense: 8,000</p>
          <p>Savings: 4,000</p>
        </div>
      </div>
    </>
  );
}
