import React from 'react';
import { Radar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

interface RadarChartProps {
  scores: {
    pazar: number;
    ekip: number;
    urun: number;
    finans: number;
  };
}

const RadarChart: React.FC<RadarChartProps> = ({ scores }) => {
  const data = {
    labels: ['Pazar Potansiyeli', 'Ekip Yetkinliği', 'Ürün/Teknoloji', 'Finansal Model'],
    datasets: [
      {
        label: 'Girişim Skoru',
        data: [scores.pazar, scores.ekip, scores.urun, scores.finans],
        backgroundColor: 'rgba(79, 70, 229, 0.2)', // Indigo-600 20%
        borderColor: 'rgba(79, 70, 229, 1)',     // Indigo-600
        borderWidth: 2,
        pointBackgroundColor: '#ffffff',
        pointBorderColor: 'rgba(79, 70, 229, 1)',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgba(79, 70, 229, 1)',
      },
      {
        label: 'Sektör Ortalaması',
        data: [7, 6, 7, 5],
        backgroundColor: 'rgba(148, 163, 184, 0.1)', // Slate-400 10%
        borderColor: 'rgba(148, 163, 184, 0.5)',   // Slate-400
        borderDash: [5, 5],
        borderWidth: 1,
        pointRadius: 0,
      }
    ],
  };

  const options = {
    scales: {
      r: {
        angleLines: {
          display: true,
          color: 'rgba(0, 0, 0, 0.05)',
        },
        suggestedMin: 0,
        suggestedMax: 10,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
        },
        ticks: {
          stepSize: 2,
          backdropColor: 'transparent',
          color: '#94a3b8'
        },
        pointLabels: {
          font: {
            size: 11,
            family: 'Inter, sans-serif'
          },
          color: '#475569'
        }
      },
    },
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          usePointStyle: true,
          boxWidth: 8
        }
      }
    }
  };

  return (
    <div className="w-full h-full flex items-center justify-center p-4">
      <Radar data={data} options={options} />
    </div>
  );
};

export default RadarChart;
