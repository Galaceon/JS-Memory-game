function startGame() {
    table.innerHTML = ''; // Limpia el tablero antes de iniciar el juego
    GivemeCard(levels[currentLevel].card);
    maxCounter()
    starter.removeEventListener("click", startGame); // Remover el event listener después del primer clic
    document.querySelector("#buttonSound").cloneNode().play()
}

starter.addEventListener("click", startGame);
starter.addEventListener("click", startTimer)
starter.addEventListener("mousedown", buttonEvent);
starter.addEventListener("mouseup", buttonEvent);

function buttonEvent(event) {
    if (event.type === "mousedown") {
        this.classList.add("pressed");
    } else if (event.type === "mouseup") {
        this.classList.remove("pressed");
    }
}
document.addEventListener("mouseup", function() {
    var allPressed = document.querySelectorAll(".pressed");
    allPressed.forEach(function(element) {
        element.classList.remove("pressed");
    });
});