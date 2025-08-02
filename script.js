let elem = document.getElementById("zoom");
let scale = 1;
let grow = true;
let colors = ["#6a1b9a", "#d81b60", "#3949ab", "#00897b", "#f4511e"];
let colorIndex = 0;

setInterval(() => {
  // Scale change
  scale = grow ? scale + 0.01 : scale - 0.01;
  if (scale >= 1.3 || scale <= 1) {
    grow = !grow;
    // Change background color
    colorIndex = (colorIndex + 1) % colors.length;
    elem.style.backgroundColor = colors[colorIndex];
  }

  elem.style.transform = `scale(${scale})`;
}, 20);
