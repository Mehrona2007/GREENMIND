const slider = document.querySelector(".slider");
const next = document.getElementById("next");
const prev = document.getElementById("prev");

let index = 0;
const cards = document.querySelectorAll(".card");
const total = cards.length;

// 2 ta card ko‘rinadi → 50%
function update() {
    slider.style.transform = `translateX(-${index * 50}%)`;
}

// NEXT
next.onclick = () => {
    if(index < total - 2){
        index++;
        update();
    }
};

// PREV
prev.onclick = () => {
    if(index > 0){
        index--;
        update();
    }
};
