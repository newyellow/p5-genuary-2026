window.onload = () => {
  const container = document.body;
  container.style.backgroundColor = "#111";
  container.style.display = "grid";
  container.style.gridTemplateColumns = "repeat(10, 1fr)";
  container.style.width = "100vw";
  container.style.height = "100vh";
  for(let i = 0; i < 100; i++) {
    const div = document.createElement("div");
    div.style.border = "1px solid #0055ff";
    div.style.backgroundColor = Math.random() > 0.8 ? "#0055ff" : "transparent";
    container.appendChild(div);
  }
};