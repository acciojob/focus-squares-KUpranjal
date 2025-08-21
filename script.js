//your JS code here. If required.
// Select all squares
const squares = document.querySelectorAll(".square");

// Loop through each square
squares.forEach((square, index) => {
  // On mouse enter: change others to Coffee
  square.addEventListener("mouseenter", () => {
    squares.forEach((s, i) => {
      if (i !== index) {
        s.style.backgroundColor = "#6F4E37"; // Coffee
      } else {
        s.style.backgroundColor = "#E6E6FA"; // Keep hovered one Lavender
      }
    });
  });

  // On mouse leave: reset all to Lavender
  square.addEventListener("mouseleave", () => {
    squares.forEach(s => {
      s.style.backgroundColor = "#E6E6FA"; // Reset all
    });
  });
});
