function showStory() {
    document.querySelector(".hero").classList.add("hidden");
    document.getElementById("storySection").classList.remove("hidden");
}

function showProposal() {
    document.getElementById("storySection").classList.add("hidden");
    document.getElementById("proposalSection").classList.remove("hidden");
}

function finalScreen() {
    document.getElementById("proposalSection").classList.add("hidden");
    document.getElementById("finalSection").classList.remove("hidden");
    launchConfetti();
}

/* Floating Hearts */
setInterval(() => {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 15 + "px";
    document.querySelector(".hearts").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}, 800);

/* Confetti */
function launchConfetti() {
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement("div");
        confetti.innerHTML = "🎉";
        confetti.style.position = "fixed";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-20px";
        confetti.style.fontSize = "20px";
        confetti.style.animation = "fall 3s linear forwards";
        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 3000);
    }
}

const style = document.createElement("style");
style.innerHTML = `
@keyframes fall {
    to { transform: translateY(100vh); opacity: 0; }
}`;
document.head.appendChild(style);
