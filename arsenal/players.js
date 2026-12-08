let ids = ["raya", "kepa", "meslier", "saliba", "mosquera", "white", "hincapie", "gabriel", "timber", "konsa", "calafiori", "mls", "odegaard", "eze", "merino", "zubimendi", "guimaraes", "rice", "saka", "gyokeres", "tzolis", "madueke", "havertz"];

function setup() {
  noCanvas();

  for (let i = 0; i < ids.length; i++) {
    const pic = document.getElementById(ids[i]);
    const caption = document.getElementById(ids[i] + "-caption");

    caption.style.border = "1px solid black";
    caption.style.visibility = "hidden";

    pic.addEventListener("mouseenter", () => {
      caption.style.visibility = "visible";
    });

    pic.addEventListener("mouseleave", () => {
      caption.style.visibility = "hidden";
    });
  }
}