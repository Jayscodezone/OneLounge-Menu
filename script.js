document.addEventListener("DOMContentLoaded", () => {
  const uberEatsButton = document.getElementById("uber-eats-button");
  const doordashButton = document.getElementById("doordash-button");

  if (uberEatsButton) {
    uberEatsButton.addEventListener("click", (event) => {
      event.preventDefault();
      window.location.href = "https://www.ubereats.com/";
    });
  }

  if (doordashButton) {
    doordashButton.addEventListener("click", (event) => {
      event.preventDefault();
      window.location.href = "https://www.doordash.com/";
    });
  }
});
