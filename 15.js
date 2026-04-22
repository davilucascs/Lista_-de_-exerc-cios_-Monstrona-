const prompt = require('prompt-sync')()

let repetir = true
let notas = 0
let aluno = 0

while(repetir == true){
    let pergunta = prompt("Gostaria de Informar Sua Nota ? : ")
    if(pergunta == "sim" || pergunta == "SIM"){
         notas += parseFloat(prompt("Me fala a sua nota que vai ser Aguardada :  "))
         aluno++
    }else{
        repetir = false
    }
    
}
console.log(`Você tirou a media: ${(notas/aluno).toFixed(2)}`)