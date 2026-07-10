// const rootDiv = document.getElementById("root");

// rootDiv.innerText ="Hello, Jenga!";


// function myFirstFunctionCode() {

//     rootDiv.innerHTML = `
//         <div>
//             <h2> Hell Yeah, finally learning javaScript from scratch. </h2>
//             <p> I'm really happy to learn this, was lost the other time, this time it's a never never <br> and every saturday i must drop atleast 2 projects and push atleast push 1 to github</p>
//         </div>
//     `;

//     rootDiv.style.backgroundColor = "Lightblue";
//     rootDiv.style.padding ="20px";
//     rootDiv.style.justifyContent ="flexstart";
//     rootDiv.style.fontSize ="40px";
//     rootDiv.style.display ="flex";
//     rootDiv.style.fontWeight="bolder"


// }

// myFirstFunctionCode();






// console.log("hello World");

// // alert("Hey hey, am active, you?")  


// let fullName = "Rejoice" + " " + "Uchechukwu";
// // rootDiv.innerText = fullName;
// console.log(fullName);

// let e = 5
//  d = 7
//  r = e*d
// console.log(r)

// const goHome = document.querySelector(".goHome");

// function freeStudents(){
//     goHome.innerHTML = `
//         <di>
//             <h2> My Dear students, I know it's been adventurous today</h2>
//             <p> <b>So please lovelies GO HOME !!!</b></p>
//         </div>
//     `

// }
// freeStudents();
const form = document.getElementById("form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const submitButton = document.getElementById("submit");
const welcomeHeader = document.querySelector(".welcome h1");
const welcomeParaGraph = document.querySelector(".welcome p");

const email = "mirab3lla@yahoo.com";
const password = "Dr3amB1G";
const userName = "Akachi Victoria";


form.addEventListener("submit", function(event){
    event.preventDefault();

    if (emailInput.value == email && passwordInput.value == password){
        welcomeHeader.innerText = "Welcome" + userName + " !";
        welcomeParaGraph.innerText = "You have logged in successfully.";
    }
    else{
        alert("invalid Credentials!!!");
        emailInput.value ="";
        passwordInput.value = "";
    }
})