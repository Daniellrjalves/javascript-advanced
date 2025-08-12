/*
    🔹 var
            Escopo: função ou global

            Reatribuição: permitido

            Redeclaração: permitido no mesmo escopo

            Hoisting: sim (a variável é içada e inicializada como undefined)

Exemplo:


var nome = "João";
var nome = "Maria"; // permitido

    🔹 let
            Escopo: bloco ({ })

            Reatribuição: permitido

            Redeclaração: não permitido no mesmo escopo

            Hoisting: sim, mas não inicializada

Exemplo:


let idade = 25;
idade = 30;       // permitido
let idade = 40;   // ERRO no mesmo escopo

    🔹 const
            Escopo: bloco ({ })

            Reatribuição: não permitido

            Redeclaração: não permitido no mesmo escopo

            Hoisting: sim, mas não inicializada

Exemplo:


const pi = 3.14;
pi = 3.1415;       // ERRO: não pode reatribuir
    🔸 Dica: const não significa imutável no caso de objetos e arrays, apenas que não pode reatribuir a referência.


const pessoa = { nome: "Ana" };
pessoa.nome = "Carlos";  // permitido
pessoa = {};             // ERRO

✅ Boas práticas:
            Use const por padrão.

            Use let quando precisar reatribuir.

            Evite var (considerada obsoleta na maioria dos casos modernos).

            Se quiser, posso te dar exemplos práticos no console ou em um mini-projeto.

*/


var myVar = "Hello"
let myLet = "Olá"
const myConst = "Hei"