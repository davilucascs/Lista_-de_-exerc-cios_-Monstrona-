const prompt = require('prompt-sync')()

let numero
let valor = 0
do{
     numero = parseInt(prompt("Digite numeros: "))
     valor += numero
}while(numero != 0){
    
}console.log(` Seu valor total vai ser : ${valor}`)