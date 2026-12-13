import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend, Filler);

export default function RankChart({ history }) {
  const data = {
    labels: history.map((h) => h.date),
    datasets: [
      {
        label: 'Position',
        data: history.map((h) => h.position),
        borderColor: '#1B4F9C',
        backgroundColor: 'rgba(27,79,156,0.08)',
        tension: 0.35,
        fill: true,
        pointBackgroundColor: '#1B4F9C',
        pointRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        reverse: true,
        title: { display: true, text: 'Position (lower is better)' },
      },
    },
    plugins: {
      legend: { display: false },
    },
  };

  return <Line data={data} options={options} />;
}
