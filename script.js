const button = document.querySelector("#theme-toggle");
const image = document.querySelector("#profile-image");

button.addEventListener("click", function(){
    document.body.classList.toggle("light-mode");
    if (document.body.classList.contains("light-mode")){
        image.src = "images/light.png";
        button.textContent = "Dark"
    }
    else{
        image.src = "images/dark.png"
        button.textContent = "light"

    }
});
