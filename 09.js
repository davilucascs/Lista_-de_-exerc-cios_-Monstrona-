const prompt = require('prompt-sync')()

const tabuada = parseInt(prompt(`Qual tabuada voce quer ? `))

for( let numero = 0; numero <= 10; numero++ ){
    console.log(`${tabuada} x ${numero} = ${tabuada * numero}`)
}