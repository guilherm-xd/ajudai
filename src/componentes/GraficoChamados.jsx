import { useEffect, useRef } from "react";
import {
  Chart,
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

Chart.register(
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
);

function GraficoChamados({ rotulos, abertos, resolvidos }) {
  const canvasRef = useRef(null);
  const graficoRef = useRef(null);

  useEffect(() => {
    graficoRef.current = new Chart(canvasRef.current, {
      type: "bar",
      data: {
        labels: rotulos,
        datasets: [
          {
            label: "Abertos",
            data: abertos,
            backgroundColor: "#e11d74",
            borderRadius: 6,
          },
          {
            label: "Resolvidos",
            data: resolvidos,
            backgroundColor: "#2f6bff",
            borderRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: "bottom" } },
        scales: {
          x: { grid: { display: false } },
          y: {
            beginAtZero: true,
            ticks: { precision: 0 },
            grid: { color: "rgba(128,128,128,0.2)" },
          },
        },
      },
    });
    return () => graficoRef.current.destroy();
  }, []);

  useEffect(() => {
    const grafico = graficoRef.current;
    grafico.data.labels = rotulos;
    grafico.data.datasets[0].data = abertos;
    grafico.data.datasets[1].data = resolvidos;
    grafico.update();
  }, [rotulos, abertos, resolvidos]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Gráfico de chamados abertos e resolvidos"
      role="img"
    ></canvas>
  );
}

export default GraficoChamados;
