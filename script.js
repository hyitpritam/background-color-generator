// array of colors
const colors = ["red", "blue", "green", "yellow", "purple", "orange", "black", "pink" ];

//select button
const button = document.querySelector("#changeColor");

//add event listener
button.addEventListener("click", () => {
    //generate random index
    const randomIndex = Math.floor(Math.random() * colors.length);

    //change background color
    document.body.style.backgroundColor = colors[randomIndex];
});