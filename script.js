
function toggleDarkMode() {
  document.documentElement.classList.toggle("dark");
}


const counters = document.querySelectorAll("[data-count]");

counters.forEach(counter => {
  let start = 0;
  const end = Number(counter.dataset.count);

  const interval = setInterval(() => {
    start++;
    counter.textContent = start;

    if (start === end) {
      clearInterval(interval);
    }
  }, 20);
});
