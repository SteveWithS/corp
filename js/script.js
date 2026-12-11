const boss1 = document.querySelector("#boss1");
const radahn = document.querySelector("#radahn");

if (boss1 && radahn) {
    boss1.addEventListener("click", () => {
        const isActive = radahn.classList.toggle("active");
        boss1.setAttribute("ani1-pressed", isActive.toString());
        console.log("boss 1 klickad");
    });
}

const boss2 = document.querySelector("#boss2");
const godrick = document.querySelector("#godrick");

if (boss2 && godrick) {
    boss2.addEventListener("click", () => {
        const isActive = godrick.classList.toggle("active");
        boss2.setAttribute("ani1-pressed", isActive.toString());
        console.log("boss 2 klickad");
    });
}

const boss3 = document.querySelector("#boss3");
const rennala = document.querySelector("#rennala");

if (boss3 && rennala) {
    boss3.addEventListener("click", () => {
        const isActive = rennala.classList.toggle("active");
        boss3.setAttribute("ani1-pressed", isActive.toString());
        console.log("boss 3 klickad");
    });
}

const boss4 = document.querySelector("#boss4");
const rykard = document.querySelector("#rykard");

if (boss4 && rykard) {
    boss4.addEventListener("click", () => {
        const isActive = rykard.classList.toggle("active");
        boss4.setAttribute("ani1-pressed", isActive.toString());
        console.log("boss 4 klickad");
    });
}

const boss5 = document.querySelector("#boss5");
const niall = document.querySelector("#niall");

if (boss5 && niall) {
    boss5.addEventListener("click", () => {
        const isActive = niall.classList.toggle("active");
        boss5.setAttribute("ani1-pressed", isActive.toString());
        console.log("boss 5 klickad");
    });
}

const boss6 = document.querySelector("#boss6");
const maliketh = document.querySelector("#maliketh");

if (boss6 && maliketh) {
    boss6.addEventListener("click", () => {
        const isActive = maliketh.classList.toggle("active");
        boss6.setAttribute("ani1-pressed", isActive.toString());
        console.log("boss 6 klickad");
    });
}