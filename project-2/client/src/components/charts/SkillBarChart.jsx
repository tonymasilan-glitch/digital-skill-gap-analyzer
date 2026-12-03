import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function SkillBarChart({ skills = [] }) {
  const labels = skills.map((s) => s.skill_name);
  const currentScores = skills.map((s) => (s.current_proficiency !== null ? s.current_proficiency : 0));
  const requiredScores = skills.map((s) => s.required_proficiency);

  const data = {
    labels,
    datasets: [
      {
        label: 'Current Proficiency (%)',
        data: currentScores,
        backgroundColor: '#6D597A',
        borderRadius: 6
      },
      {
        label: 'Required Proficiency (%)',
        data: requiredScores,
        backgroundColor: '#6B9AC4',
        borderRadius: 6
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: { beginAtZero: true, max: 100 }
    },
    plugins: {
      legend: { position: 'top' }
    }
  };

  return (
    <div style={{ height: 300 }}>
      <Bar data={data} options={options} />
    </div>
  );
}
