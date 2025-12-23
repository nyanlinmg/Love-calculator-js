const progressBar = document.getElementById("progress-bar");
const btn = document.querySelector("#btn");
const result = document.querySelector("#result");
const progress = document.querySelector(".progress");
const name1 = document.querySelector("#name1");
const name2 = document.querySelector("#name2");
const error = document.querySelector("#error");
let count = 0;

// Function to display love message based on percentage
function displayLoveMessage(percentage) {
    let message = '';
    
    if (percentage <= 20) {
        message = "Not compatible. Maybe just stay friends.";
    } else if (percentage <= 40) {
        message = "There's a small spark. Give it time!";
    } else if (percentage <= 60) {
        message = "Good compatibility! Worth exploring.";
    } else if (percentage <= 80) {
        message = "Great match! You two have strong potential!";
    } else {
        message = "Perfect match! True love indeed! ❤️❤️";
    }
    
    return message;
}

btn.addEventListener("click", () => {
    count++;
    let check = false;
    if(name1.value === "" || name2.value === ""){
        error.textContent = "Please enter both names";
        error.style.color = "red";
        error.classList.add("mt-2");
        check = true;
    }

    if(!check){
        let rand = Math.floor(Math.random() * 100) + 1;
        error.textContent = "";

        if(count < 2){

            progressBar.animate([
                {width: "0%"},
                {width: `${rand}%`}
            ],{
                duration: 2000,
                iterations: 1,
                fill: "forwards"
            })

            progress.style.display = "block";
            progressBar.style.width = `${rand}%`;
            progressBar.style.height = "20px";
            progressBar.style.background = "linear-gradient(to right,#134686,#ED3F27)";
            progressBar.textContent = `${rand}%`;
            
            setTimeout(() => {
                let show = displayLoveMessage(rand);

                if(rand <= 40){
                        result.style.color = "red";
                    } else if (rand <= 70) {
                        result.style.color = "orange";
                    } else {
                        result.style.color = "gold";
                    }
                    result.innerHTML = `<strong>${rand}%</strong> - ${show}`;
                    result.style.fontSize = "20px";

                },1000)
            }
        else{
                result.innerHTML = "";
                result.style.fontSize = "0px";
                progress.style.display = "none";
                error.textContent = "Click the button once, refresh to try again";
                error.style.color = "orange";
                error.classList.add("mt-2");
            }
        }
})