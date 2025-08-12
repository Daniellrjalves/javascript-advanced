/*
O que é uma Promise?

Uma Promise é um objeto que representa uma operação assíncrona, que pode:

Resolver com sucesso (resolve)

Rejeitar com erro (reject)

✨ Exemplo simples com Promise
        
        const promessa = new Promise((resolve, reject) => {
        const sucesso = true;

        if (sucesso) {
            resolve("Deu certo!");
        } else {
            reject("Deu errado!");
        }
        });

promessa
  .then((resultado) => console.log(resultado)) // se deu certo
  .catch((erro) => console.error(erro));       // se deu erro
⚡ Async / Await
async e await são formas mais limpas e legíveis de lidar com Promises.

✅ Exemplo com async e await

        function pegarDados() {
        return new Promise((resolve) => {
            setTimeout(() => {
            resolve("Dados recebidos");
            }, 2000);
        });
        }

        async function executar() {
        console.log("Buscando dados...");
        const resultado = await pegarDados();
        console.log(resultado);
        }

executar();
⛔ Tratando erros com try/catch

        async function executar() {
        try {
            console.log("Buscando dados...");
            const resultado = await pegarDados();
            console.log(resultado);
        } catch (erro) {
            console.error("Erro ao buscar dados:", erro.message);
        }
        }
📌 Diferença entre .then/.catch e async/await
.then() / .catch()	async / await + try / catch
Sintaxe mais antiga	Sintaxe mais moderna e limpa
Mais difícil de ler em cadeia	Mais parecida com código síncrono
Usada com Promises	Usa Promise por baixo dos panos

🧪 Simulação completa com erro

            function buscarUsuario(id) {
            return new Promise((resolve, reject) => {
                setTimeout(() => {
                if (id === 1) {
                    resolve({ nome: "Daniel", idade: 30 });
                } else {
                    reject(new Error("Usuário não encontrado"));
                }
                }, 1000);
            });
            }

            async function exibirUsuario(id) {
            try {
                const usuario = await buscarUsuario(id);
                console.log("Usuário:", usuario);
            } catch (erro) {
                console.error("Erro:", erro.message);
            }
            }

            exibirUsuario(2); // Vai cair no catch



*/