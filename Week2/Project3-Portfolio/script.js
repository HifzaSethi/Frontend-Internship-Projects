new Chart(document.getElementById("skillsChart"), {
  type: "radar",
  data: {
    labels: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Graphic Design"],
    datasets: [
      {
        label: "Skill Level",
        data: [90, 85, 80, 75, 60, 85],
        fill: true,
      },
    ],
  },
});
