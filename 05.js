const prompt = require('prompt-sync')()
////

const ano_atual = 2026
const nascimento = parseInt(prompt(`Qual ano voce nasceu ? : `))
const soma = ano_atual-nascimento

if (ano_atual >= 18){
    console.log(`Voce é maior de idade parabens:  ${soma}`)

    
} else if (ano_atual <= 17){

    console.log(`Voce nao é maior de idade:  ${soma}`)
}