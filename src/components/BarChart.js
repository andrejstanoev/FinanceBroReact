import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function BarChart({ budgets }) {
  const budgetNames = budgets.map((budget) => budget.name);
  const budgetTotals = budgets.map((budget) => budget.money);
  const budgetSpent = budgets.map((budget) =>
    budget.expenses.reduce((sum, expense) => sum + expense.amount, 0)
  );

  const data = {
    labels: budgetNames,
    datasets: [
      {
        label: "Budget Amount",
        data: budgetTotals,
        backgroundColor: "rgba(72, 158, 245)",
      },
      {
        label: "Spent Amount",
        data: budgetSpent,
        backgroundColor: "rgb(203, 239, 252)",
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
        labels: {
          font: {
            size: 18,
          },
        },
      },
      title: {
        display: false,
        text: "Budgets vs Spent Money",
        font: {
          size: 18,
        },
      },
    },
    scales: {
      x: {
        ticks: {
          font: {
            size: 18,
          },
        },
      },
      y: {
        ticks: {
          font: {
            size: 16,
          },
        },
      },
    },
  };

  return <Bar data={data} options={options} />;
}

export default BarChart;
