import React from 'react';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
} from 'chart.js';
import { Radar } from 'react-chartjs-2';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

export default function SkillRadarChart({ skills = [] }) {
  if (skills.length < 3) {
    return <p className="text-muted small my-4 text-center">At least 3 career skills are needed to render the radar chart.</p>;
  }

  const data = {
    labels: skills.map((s) => s.skill_name),
    datasets: [
      {
        label: 'Current Proficiency',
        data: skills.map((s) => (s.current_proficiency !== null ? s.current_proficiency : 0)),
        backgroundColor: 'rgba(109, 89, 122, 0.22)',
        borderColor: '#6D597A',
        borderWidth: 2
      },
      {
        label: 'Career Benchmark',
        data: skills.map((s) => s.required_proficiency),
        backgroundColor: 'rgba(107, 154, 196, 0.16)',
        borderColor: '#6B9AC4',
        borderDash: [4, 4],
        borderWidth: 2
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      r: {
        beginAtZero: true,
        max: 100,
        ticks: { stepSize: 25 }
      }
    }
  };

  return (
    <div style={{ height: 300 }}>
      <Radar data={data} options={options} />
    </div>
  );
}
