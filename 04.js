const prompt = require('prompt-sync')()
 
const numero = parseInt(prompt(`Digita um numero par ou Impar : `))
if( numero % 2 == 0 ){
    console.log(`Seu resultado é par`)
}else
   console.log(`Seu resultado é impar`)