import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function SkillDoughnutChart({ readiness }) {
  if (!readiness) return null;

  const data = {
    labels: ['Requirement Met', 'Needs Improvement', 'Major Skill Gap', 'Not Assessed'],
    datasets: [
      {
        data: [
          readiness.met_count,
          readiness.improvement_count,
          readiness.major_gap_count,
          readiness.unassessed_count
        ],
        backgroundColor: ['#4E9A74', '#6B9AC4', '#B56576', '#6D597A'],
        borderWidth: 2,
        borderColor: '#FFFFFF'
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' }
    }
  };

  return (
    <div style={{ height: 260 }}>
      <Doughnut data={data} options={options} />
    </div>
  );
}
