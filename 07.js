const prompt = require('prompt-sync')()

let idade = parseInt(prompt(`Quantos anos voce tem ?  : `))
let estudante = prompt(`Voce é um estudante ? : `)

if(estudante == "sim" || estudante == "Sim"|| estudante == "SIM"|| idade >=60  ){
    console.log(`Conseguiu o desconto`)
}else{
    console.log(`Voce nao recebera o desconto : `)
}


