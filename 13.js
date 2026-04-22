const prompt = require('prompt-sync')();
    let repeticao = true

    while(repeticao == true){
        let nota = parseFloat(prompt(`Digite uma nota entre 0 a 10: `))
        if(nota <=10){
            console.log(`${nota}`)
        }else{
            repeticao = false
        }
    }