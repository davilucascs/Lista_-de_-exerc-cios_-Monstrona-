const prompt = require('prompt-sync')()

let numero = parseInt(prompt("Me fala um numero: "))
let i 
let mutiplicar = 1

for(i = numero ; i>1 ; i--){
mutiplicar = mutiplicar * i
console.log(mutiplicar)
}