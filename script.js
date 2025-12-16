const places = [
    {
        name: "taj mahal",
        img: "tajmahal.webp",
        hints: ["Located in India", "City: Agra", "Built by Shah Jahan"]
    },
    {
        name: "eiffel tower",
        img: "eiffel.jpg",
        hints: ["Located in Europe", "City of Love", "Country: France"]
    },
    {
        name: "statue of liberty",
        img: "statue of liberty.jpg",
        hints: ["Gift from France", "Located in New York", "A symbol of freedom"]
    },
    {
        name: "great wall of china",
        img: "great wall of china.jpg",
        hints: ["Visible from space (myth)", "Located in Asia", "Built for protection"]
    },
    {
        name: "colosseum",
        img: "colloseum.jpg",
        hints: ["Located in Italy", "Ancient gladiator arena", "City: Rome"]
    },
    {
        name: "pyramids of giza",
        img: "pyramids of giza.jpg",
        hints: ["Located in Africa", "Egyptian tomb structures", "One of the Seven Wonders"]
    }
];

let index = 0;
let hintCount = 0;
let score = 0;

const img = document.getElementById("place-img");
const input = document.getElementById("guess-input");
const result = document.getElementById("result");
const hintText = document.getElementById("hint");
const scoreText = document.getElementById("score");
const nextBtn = document.getElementById("next-btn");
const hintBtn = document.getElementById("hint-btn");

function loadPlace() {
    img.src = places[index].img;
    img.style.filter = "blur(12px)";
    input.value = "";
    result.textContent = "";
    hintText.textContent = "";
    hintCount = 0;
}

document.getElementById("guess-btn").addEventListener("click", () => {
    const guess = input.value.toLowerCase().trim();
    if (guess === places[index].name) {
        result.textContent = "Correct!";
        img.style.filter = "blur(0px)";
        score += 10;
        scoreText.textContent = `Score: ${score}`;
        nextBtn.style.display = "inline";
    } else {
        result.textContent = "Wrong Answer! Try Again!";
        showHint();
    }
});

function showHint() {
    if (hintCount < places[index].hints.length) {
        hintText.textContent = "Hint: " + places[index].hints[hintCount];
        hintCount++;
    } else {
        hintText.textContent = "No more hints available!";
    }
}

hintBtn.addEventListener("click", showHint);

nextBtn.addEventListener("click", () => {
    index++;
    if (index >= places.length) {
        result.textContent = "Game Over! You completed all places";
        nextBtn.style.display = "none";
        hintBtn.style.display = "none";
        img.style.filter = "blur(0px)";
    } else {
        nextBtn.style.display = "none";
        loadPlace();
    }
});

loadPlace();
