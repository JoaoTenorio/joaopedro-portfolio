function trocarDashboard() {
  const selecionado = document.getElementById("dashboardSelect").value;
  const dashboards = document.querySelectorAll(".dash-frame");

  dashboards.forEach(frame => {
    frame.classList.add("hidden");
  });

  document.getElementById(selecionado).classList.remove("hidden");
}