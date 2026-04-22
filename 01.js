const prompt = require('prompt-sync')()
///
const nota = parseFloat (prompt (`Qual é sua primeira nota ?`))
const nota_2= parseFloat (prompt (`Qual é sua segunda nota ?`))
const soma = (nota+nota_2)/2 

console.log(`A soma de sua media é : ${soma}`)

