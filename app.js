const http = require("http");

const servidor = http.createServer((req, res)=>{

    const dados = {
        mensagem: 'Olá',
        hora: new Date()
    }

    res.writeHead(200, {
        "Content-Type": "application/json"
    });

    res.end(JSON.stringify(dados))
});

servidor.listen(3000, ()=>{
    console.log("Rodando em: http://localhost:3000")
})