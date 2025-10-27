// Store a reference to the <h1> in a variable
const myHeading = document.querySelector("h1");
const myImage = document.querySelector("img");  

let myButton = document.querySelector("button");
let myHeadingButton = document.querySelector("h1");

// Update the text content of the <h1>
myHeading.textContent = "Hello world!";

myImage.addEventListener("click", () => {
    const mySrc = myImage.getAttribute("src");
    if (mySrc === "Images/goots.png"){
        myImage.setAttribute("src", "Images/honse.png");
    }
    else{
        myImage.setAttribute("src", "Images/goots.png");
    }
});

function setUserName(){
    const myName = prompt("Please enter your name.");
    if(!myName){
        setUserName();
    }
    localStorage.setItem("name", myName);
    myHeading.textContent = `fat, ${myName}`;
}

//Initialization
if(!localStorage.getItem("name")){
    setUserName();
}
else{
    const storedName = localStorage.getItem("name");
    myHeading.textContent = `fat, ${storedName}`;
}

myButton.addEventListener("click",() =>{
    setUserName();
});