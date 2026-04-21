
const http = require("http");
const { handleRequest } = require("./routes"); // É a função que vai importar as rotas já configuradas
const PORT = 3000; // Porta onde o servidor vai rodar
const server = http.createServer((req, res) => {
    handleRequest(req, res); // Todas as requisições são redirecionadas para uma função que vai ter que lidar com as rotas
});
server.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});