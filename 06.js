const prompt = require('prompt-sync')()
///
const nota = parseFloat (prompt(`Me fala sua nota final: `))
const frequecia = parseInt(prompt(`Me fala quantidade de faltas : `))
///
if(nota > 100 ){
    console.log(`Somente de 0 a 100 :`)
}else if ( nota >= 70 ){
    if(frequecia >=75){
        console.log(`Voce esta Aprovado por frequencia :`)
    }else{
        console.log(`Voce passou por nota mais nao passou por frequencia :`)
    }
}




