import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { formatDate } from '../../utils/formatters';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function ProgressLineChart({ timeline = [] }) {
  if (timeline.length === 0) {
    return (
      <div className="text-center text-muted py-5">
        <i className="bi bi-graph-up fs-2 d-block mb-2"></i>
        Complete at least one assessment to visualize your career readiness progression.
      </div>
    );
  }

  const data = {
    labels: timeline.map((item, idx) => `Attempt #${idx + 1} (${formatDate(item.recorded_at)})`),
    datasets: [
      {
        label: 'Weighted Career Readiness (%)',
        data: timeline.map((item) => item.readiness_score),
        borderColor: '#6D597A',
        backgroundColor: 'rgba(109, 89, 122, 0.16)',
        tension: 0.25,
        fill: true
      },
      {
        label: 'Assessment Coverage (%)',
        data: timeline.map((item) => item.coverage_percentage),
        borderColor: '#6B9AC4',
        borderDash: [5, 5],
        tension: 0.25
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: { beginAtZero: true, max: 100 }
    }
  };

  return (
    <div style={{ height: 290 }}>
      <Line data={data} options={options} />
    </div>
  );
}
