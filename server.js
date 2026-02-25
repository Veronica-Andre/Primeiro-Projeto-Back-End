// os comentários estão no caderno

const express = require('express')

const app = express()

app.get('/', (req,res)=>{
    res.send('Olá Mundo!')
})

const port = 3000

app.listen(port,()=>{
console.log(`Servirdor rodando em http://localhost:${port}`)
})