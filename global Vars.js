var cards = [["👹", "🤡"], ["😻", "🦄"], ["🔥", "💦"], ["❗", "👄"]]                               
var table = document.querySelector("#table");                      
var starter = document.querySelector(".buttonStyle1");
var totalMovs = 0;
var seconds = 0;
var minutes = 0;
var gameStarted = false; //booleano para el restart, hasta que no se inicie el juego
                        //dandole al boton de start y iniciando la funcion givemeCard
                        //este booleano no cambiara a true (en restart.js)

var currentLevel = 0;
var movements = 0;
var levels = [
    {
        card: cards[0],
        maxMovements : 3
    },
    {
        card: cards[0].concat(cards[1]),
        maxMovements : 8
    },
    {
        card: cards[0].concat(cards[1], cards[2]),
        maxMovements : 12
    },
    {
        card: cards[0].concat(cards[1], cards[2], cards[3]),
        maxMovements : 16
    }
]