const track1 = document.getElementById("carouselTrack2");
const cards1 = document.querySelectorAll(".team-card1");
const nextBtn1 = document.getElementById("nextBtn1");
const prevBtn1 = document.getElementById("prevBtn1");

let index1 = 0;

function getVisibleCard() {
  return window.innerWidth >= 992 ? 2 : 1;
}

function updateSlide1() {
  const visible = getVisibleCard();
  const maxIndex = cards1.length - visible;

  if (index1 > maxIndex) index1 = maxIndex;
  if (index1 < 0) index1 = 0;

  const movePercent = (100 / visible) * index1;
  track1.style.transform = `translateX(-${movePercent}%)`;
}

nextBtn1.addEventListener("click", () => {
  index1++;
  updateSlide1();
});

prevBtn1.addEventListener("click", () => {
  index1--;
  updateSlide1();
});

window.addEventListener("resize", updateSlide1);

updateSlide1();
