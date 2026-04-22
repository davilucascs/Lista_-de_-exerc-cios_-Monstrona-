const prompt = require('prompt-sync')()
///
const idade = parseInt(prompt(`Qual é sua idade ? `))
const dias  = 365
const valor = idade*dias 
console.log(`Sua idade em dias será : ${ valor}`)