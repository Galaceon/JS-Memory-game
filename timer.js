function startTimer(){
    // he sacado la var minutos y segundos a globales
    var secondsText;
    var minutesText;

    function refreshTime(){
        seconds++;
        if (seconds > 59){
            seconds = 0;
            minutes++;
        }

    secondsText = seconds
    minutesText = minutes

    if (seconds < 10) {
        secondsText = '0' + seconds
    }
    if (minutesText < 10) {
        minutesText = '0' + minutes
    }

    document.querySelector("#minutes").innerHTML = minutesText
    document.querySelector("#seconds").innerHTML = secondsText
    }

    setInterval(refreshTime, 1000)

    starter.removeEventListener("click", startTimer)
}