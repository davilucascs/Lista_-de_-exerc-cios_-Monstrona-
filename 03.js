const prompt = require('prompt-sync')()

const salario = parseFloat(prompt(`Digite seu salario : `))
const aumento = 1.15
const valor = aumento*salario

console.log(`O seu salario com aumento : ${valor}`)
