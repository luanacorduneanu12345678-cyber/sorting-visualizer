let container = document.getElementById("container");

function generateBars() {
    container.innerHTML = "";
    for (let i = 0; i < 50; i++) {
        let bar = document.createElement("div");
        bar.classList.add("bar");
        bar.style.height = Math.floor(Math.random() * 300) + "px";
        container.appendChild(bar);
    }
}

async function bubbleSort() {
    let bars = document.getElementsByClassName("bar");

    for (let i = 0; i < bars.length; i++) {
        for (let j = 0; j < bars.length - i - 1; j++) {

            bars[j].style.background = "red";
            bars[j+1].style.background = "red";

            await new Promise(resolve => setTimeout(resolve, 30));

            let h1 = parseInt(bars[j].style.height);
            let h2 = parseInt(bars[j+1].style.height);

            if (h1 > h2) {
                bars[j].style.height = h2 + "px";
                bars[j+1].style.height = h1 + "px";
            }

            bars[j].style.background = "cyan";
            bars[j+1].style.background = "cyan";
        }
    }
}

generateBars();