const track = document.querySelector('.slide-track');
track.addEventListener('mouseover', () => {
  track.style.animationPlayState = 'paused';
});
track.addEventListener('mouseout', () => {
  track.style.animationPlayState = 'running';
});


// Toggle red color on heart click
const hearts = document.querySelectorAll(".heart");

hearts.forEach(heart => {
  heart.addEventListener("click", () => {
    heart.classList.toggle("liked");
  });
});

// // Toggle active tab
// const tabs = document.querySelectorAll(".tab");

// tabs.forEach(tab => {
//   tab.addEventListener("click", () => {
//     tabs.forEach(t => t.classList.remove("active"));
//     tab.classList.add("active");
//   });
// });
