/*
    JSON -  JavaScript Object Notation


    - Padrão de troca e armazenamento de informações
    - Padrão lógico simples
    - Leve para ser enviado e recebido
    - Simples e fácil de entender
    - Derivado do JavaScript
    - Utiliza o formato chave / valor

*/

const { jsxs } = require("react/jsx-runtime")


const user = {
    nome: "Daniel",
    idade: 34,
    filhos: null,
    hobbies: ["Codar", "Fórmula 1", "Estudar", "Filmes", "Pescar"],
    casado: false,
    empresas: {
        devclu: {
            fundada: 2001,
            colaboradores: 40
        },

        monsterapp: {
            fundada: 2023,
            colaboradores: 4
        },

        atlas: {
            fundada: 2023,
            colaboradores: 5
        },

        agendasua: {
            fundada: 2023,
            colaboradores: 4
        }
    }
}


const userJson = JSON.stringify(user)

const userJsonToJS = JSON.parse(userJson)

console.log(userJsonToJS)