const TOTAL_CATS = 10;
let index = 0;
let likedCats = [];

const catCard = document.getElementById("cat-card");
const likeLabel = document.getElementById("like-label");
const nopeLabel = document.getElementById("nope-label");
const progress = document.getElementById("progress");
const summary = document.getElementById("summary");
const likeCount = document.getElementById("like-count");
const likedCatsDiv = document.getElementById("liked-cats");

let startX = 0;

const cats = Array.from({ length: TOTAL_CATS }, (_, i) =>
  `https://cataas.com/cat?width=400&height=400&cache=${Date.now() + i}`
);


function updateUI() {
  catCard.src = cats[index];
  progress.textContent = `Cat ${index + 1} / ${TOTAL_CATS}`;
  likeLabel.style.opacity = 0;
  nopeLabel.style.opacity = 0;
  catCard.style.transform = "translateX(0)";
}

updateUI();

catCard.addEventListener("touchstart", e => {
  startX = e.touches[0].clientX;
});

catCard.addEventListener("touchmove", e => {
  const moveX = e.touches[0].clientX - startX;
  catCard.style.transform = `translateX(${moveX}px) rotate(${moveX / 15}deg)`;

  if (moveX > 50) likeLabel.style.opacity = 1;
  if (moveX < -50) nopeLabel.style.opacity = 1;
});

catCard.addEventListener("touchend", e => {
  const diff = e.changedTouches[0].clientX - startX;

  if (diff > 100) likeCat();
  else if (diff < -100) dislikeCat();
  else updateUI();
});

function likeCat() {
  likedCats.push(cats[index]);
  swipeAway(1);
}

function dislikeCat() {
  swipeAway(-1);
}

function swipeAway(direction) {
  catCard.style.transform = `translateX(${direction * 400}px) rotate(${direction * 20}deg)`;
  setTimeout(nextCat, 300);
}

function nextCat() {
  index++;
  if (index < cats.length) {
    updateUI();
  } else {
    showSummary();
  }
}

function showSummary() {
  document.querySelector(".buttons").classList.add("hidden");
  document.getElementById("card-container").classList.add("hidden");
  summary.classList.remove("hidden");
  likeCount.textContent = likedCats.length;

  likedCats.forEach(src => {
    const img = document.createElement("img");
    img.src = src;
    likedCatsDiv.appendChild(img);
  });
}
