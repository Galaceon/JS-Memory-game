function discover(){
    console.log(totalMovs)
    var totalDiscovered = document.querySelectorAll(".discovered:not(.succes)")
    if(totalDiscovered.length > 1){
        return
    }   //en el primer clic la clase .discovered aun no se agrego(se agrega justo abajo, pero no aun)
        //por lo tanto length es NADA o 0 y el return no se activa, en el segundo clic hay 1 .discovered
        //por lo que length de 1 > 1 seria false y esto tampoco se activa, en el siguiente clic ya seria
        // length 2 > 1, por lo tanto true, y el resto del codigo de abajo no se activa//
        
    

    this.classList.add("discovered") //1 PRIMER CLIC = 0 para totalDescubiertas y 1 
                                    //2 SEGUNDO CLIC = 1 para totalDescubiertas y 2    (Esto fue comentado antes de añadir los dos :not(.succes))
                                   //3 TERCER   CLIC = 2 para totalDescubiertas y 3 

    document.querySelector("#cardYugi").cloneNode().play()


    var discovered = document.querySelectorAll(".discovered:not(.succes)");
    if (discovered.length < 2){ 
        return
    }  //en el primer clic seria un .discovered, por lo tanto es menor que 2 y el 
       //return se activa, en el segundo clic hay dos .return, por lo tanto 2 es
       //igual a 2, no es menor, si no igual, asique el script no se activa y 
       //deja paso a la comparacion de mas abajo

    comparation(discovered)
    refreshCount()
}