const prompt = require('prompt-sync')()


const senha = prompt(`Digita sua senha: `)
const senha_salva = prompt(`senai2026`)

if(senha == senha_salva ){
    console.log(`Sua senha ficou salva ${senha_salva}`)
    
}else{
    console.log(`Sua senha nao esta salva :C  ${ senha_salva}`)
}

