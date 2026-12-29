import Chart from "chart.js/auto";

const points = [
  { x: 8, y: 20 },
  { x: 9, y: 18 },
  { x: 9, y: 21 },
  { x: 9, y: 24 },
  { x: 10, y: 22 },
];

const chart = new Chart(document.querySelector("canvas"), {
  type: "scatter",
  data: {
    datasets: [{
      label: "Temperature",
      data: points,
      pointRadius: 6,
      pointHoverRadius: 8,
      backgroundColor: "#5846c8",
      hoverBackgroundColor: "#ef6b35",
    }],
  },
  options: {
    animation: false,
    responsive: false,
    interaction: { mode: "nearest", axis: "x", intersect: false },
    scales: {
      x: { min: 7, max: 11, ticks: { stepSize: 1 } },
      y: { min: 16, max: 26 },
    },
    plugins: { legend: { display: false } },
    onHover(event, active) {
      const values = active.map(item => points[item.index].y);
      document.querySelector("output").textContent =
        "Selected readings (" + values.length + ")  " + values.join(", ");
    },
  },
});

document.querySelector("#reverse").addEventListener("change", event => {
  chart.options.scales.x.reverse = event.target.checked;
  chart.update();
});
