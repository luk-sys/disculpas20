const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const gif = document.getElementById("gif");
const text = document.getElementById("text");

const steps = [
    {
        gif: "recursos/rusure.gif",
        text: "¿Quisiste decir que SÍ, verdad? 🤨",
        yesStyle: { height: "65%", width: "60%" },
        noStyle: { width: "30%" }
    },
    {
        gif: "recursos/3shocked-1.gif",
        text: "Se te resbaló el dedo, ¿no? 🥹",
        yesStyle: { height: "70%", width: "70%" },
        noStyle: { width: "20%" }
    },
    {
        gif: "recursos/4.crying.gif",
        text: "Voy a llorar 😭",
        yesStyle: { height: "80%", width: "80%" },
        noStyle: { width: "10%", fontSize: "4vh" } 
    },
    {
        gif: "recursos/5.crying.gif",
        text: "Por favorcito 🥺",
        yesStyle: { height: "90%", width: "96%" },
        noStyle: { display: "none" } 
    }
];

let stepIndex = 0;

const allGifs = steps.map(step => step.gif).concat(["recursos/cute-cat-cutie.gif"])

allGifs.forEach(src => {
    const img = new Image();
    img.src = src;
})


const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const gif = document.getElementById("gif");
const text = document.getElementById("text");

const steps = [
    {
        gif: "recursos/rusure.gif",
        text: "¿Quisiste decir que SÍ, verdad? 🤨",
        yesStyle: { height: "65%", width: "60%" },
        noStyle: { width: "30%" }
    },
    {
        gif: "recursos/3shocked-1.gif",
        text: "Se te resbaló el dedo, ¿no? 🥹",
        yesStyle: { height: "70%", width: "70%" },
        noStyle: { width: "20%" }
    },
    {
        gif: "recursos/4.crying.gif",
        text: "Voy a llorar 😭",
        yesStyle: { height: "80%", width: "80%" },
        noStyle: { width: "10%", fontSize: "4vh" }
    },
    {
        gif: "recursos/5.crying.gif",
        text: "Por favorcito 🥺",
        yesStyle: { height: "90%", width: "96%" },
        noStyle: { display: "none" }
    }
];

let stepIndex = 0;

// Precargar los GIF
const allGifs = steps.map(step => step.gif).concat([
    "recursos/cute-cat-cutie.gif"
]);

allGifs.forEach(src => {
    const img = new Image();
    img.src = src;
});

// Cambiar GIF, texto y estilos al presionar NO
noBtn.addEventListener("click", () => {
    if (stepIndex < steps.length) {
        const currentStep = steps[stepIndex];

        gif.src = currentStep.gif;
        text.textContent = currentStep.text;

        Object.assign(yesBtn.style, currentStep.yesStyle);
        Object.assign(noBtn.style, currentStep.noStyle);

        stepIndex++;
    }
});

// GIF final al presionar SÍ
yesBtn.addEventListener("click", () => {
    gif.src = "recursos/cute-cat-cutie.gif";
    text.textContent = "¡Sabía que dirías que SÍ! 💗";

    noBtn.style.display = "none";
});
