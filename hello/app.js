let clicks = 0;

document.getElementById("button").addEventListener("click", () => {
  clicks += 1;
  document.getElementById("text").textContent = `You have clicked ${clicks} times.`;
});
