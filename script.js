// Hire Me button

function hireMe(){
    alert("Thank you for visiting my portfolio! You can contact me for freelance work.");
}



// Typing Animation

const text = ["WordPress Developer","Frontend Designer","Freelancer"];
let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type(){

    if(count === text.length){
        count = 0;
    }

    currentText = text[count];
    letter = currentText.slice(0, ++index);

    document.querySelector(".typing").textContent = letter;

    if(letter.length === currentText.length){
        count++;
        index = 0;
    }

    setTimeout(type,150);

})();



// Scroll Reveal

window.addEventListener("scroll", function(){

    const elements = document.querySelectorAll("section");

    elements.forEach(section => {

        const position = section.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;

        if(position < screenPosition){
            section.classList.add("show");
        }

    });

});

