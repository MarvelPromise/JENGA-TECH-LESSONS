const lightDarkBtn = document.getElementById("LightDarkBtn");
const lightDarkInfo = document.getElementById("info");
const body = document.body;

function lightDarkMode() {
    if (!body.classList.contains("dark")){
        body.classList.add("dark");
        lightDarkInfo.innerText = "Click the button below to change to light mode";
        lightDarkBtn.innerText = "Change To Light Mode";
        // alert("You are changing to light mode.")
    }
    else{
        body.classList.remove("dark");
        lightDarkInfo.innerText = "Click the button below to change to dark mode";
        lightDarkBtn.innerText = "Change To Dark Mode";
        // alert("You're changing to dark mode")
    }
}

lightDarkBtn.addEventListener("click", lightDarkMode);

// lightDarkMode();