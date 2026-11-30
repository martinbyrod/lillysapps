let klick = 0;

document.getElementById("knapp").addEventListener("click", () => {
  klick += 1;
  document.getElementById("text").textContent = `Du har klickat ${klick} gånger.`;
});
