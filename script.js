const peso = document.getElementById("peso")
const altura = document.getElementById("altura")
const resultado = document.getElementById("resultado")
const estado = document.getElementById("estado")

function imc() {

    let A = parseFloat(peso.value)
    let B = parseFloat(altura.value)
    let total = A / (B*B)
    resultado.innerText = total

    if (isNaN(A) || isNaN(B)) {
        alert ("ingrese peso o altura valido")
    }
    
    if (total <= 16 ) {
        estado.innerText = "severa"
        
    } else if ( total <= 18.4 ) {
        estado.innerText = "moderado"

    } else if ( total <= 22 ) {
        estado.innerText = "bajo peso"
     
    } else if ( total <= 24.9 ) {
        estado.innerText = "normal"
     
    } else if ( total <= 29.9 ) {
        estado.innerText = "sobre peso"
     
    } else if ( total <= 34.9 ) {
        estado.innerText = "obesidad tipo 1"
     
    } else if ( total <= 39.9 ) {
        estado.innerText = "obesidad tipo 2"

     } else {
        estado.innerText = "obesidad tipo 3"
    }
}

