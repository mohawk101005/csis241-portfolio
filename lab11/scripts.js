const action1 = document.querySelector("#action1");
const action2 = document.querySelector("#action2");
const msg = document.querySelector("#message");
const cnt = document.querySelector("#count");
const title = document.querySelector("#title");

let count = 0;

function updateTitle() {

    let stars = "";

    for (let i = 0; i < 3; i++) {

        if (i < count) {
            stars += "★";
        } else {
            stars += "☆";
        }

    }

    if (count === 3) {
        title.textContent = "Audience favorite!: " + stars;
    } else {
        title.textContent = "Movie reviews: " + stars;
    }
}

function addCount() {
    count++;

    if (count > 3) {
        count = 1;
    }

    cnt.textContent = count;

    updateTitle();

    if (count === 1) {
        msg.textContent = "Skip";
    }
    else if (count === 2) {
        msg.textContent = "Maybe";
    }
    else {
        msg.textContent = "Must Watch";
    }
}

function rst() {
    count = 0;
    updateTitle();
    msg.textContent = "Unrated";
    cnt.textContent = count;
}

action1.addEventListener("click", addCount);
action2.addEventListener("click", rst);
updateTitle();

