// Sidebar Toggle
const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");

menuBtn.addEventListener("click", () => {
  const expanded = menuBtn.getAttribute("aria-expanded") === "true";
  menuBtn.setAttribute("aria-expanded", String(!expanded));
  sidebar.classList.toggle("active");
});

// Chart JS - use getContext for Chart.js
const ct = document.getElementById("myChart").getContext("2d");

new Chart(ct, {
  type: "line",
  data: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Sales",
        data: [10, 40, 30, 70, 50, 90],
        borderWidth: 2,
        tension: 0.3,
        fill: true,
        backgroundColor: "rgba(99,102,241,0.08)", // subtle fill
        borderColor: "rgba(99,102,241,0.9)",
      },
    ],
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: true, position: "top" },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: "rgba(0,0,0,0.04)" },
      },
      x: {
        grid: { display: false },
      },
    },
  },
});
