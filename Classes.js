/*
O que são Classes?
Classes são modelos (ou moldes) para criar objetos com propriedades e métodos.

No JavaScript, as classes foram introduzidas no ES6 (2015) e são uma "forma mais bonita" 
de usar a orientação a objetos, por baixo dos panos ainda funcionando com protótipos.

🧪 Exemplo básico

        class Pessoa {
        constructor(nome, idade) {
            this.nome = nome;
            this.idade = idade;
        }

        apresentar() {
            console.log(`Olá, meu nome é ${this.nome} e tenho ${this.idade} anos.`);
        }
        }

const usuario = new Pessoa("Daniel", 30);
usuario.apresentar();
🔧 O que está acontecendo aqui?
class Pessoa → define a classe

constructor() → função que roda quando usamos new

this → se refere ao objeto sendo criado

apresentar() → é um método da classe

👶 Herança em Classes

class Animal {
  constructor(nome) {
    this.nome = nome;
  }

  falar() {
    console.log(`${this.nome} fez um som.`);
  }
}

class Cachorro extends Animal {
  falar() {
    console.log(`${this.nome} latiu! 🐶`);
  }
}

const dog = new Cachorro("Bolt");
dog.falar(); // Bolt latiu!
extends → permite herdar de outra classe

super() → chama o constructor da classe pai (se necessário)

🧱 Propriedades privadas (mais novo)
Com # você pode criar propriedades privadas (não acessíveis fora da classe):


class Conta {
  #saldo = 0;

  depositar(valor) {
    this.#saldo += valor;
  }

  verSaldo() {
    return this.#saldo;
  }
}

const c = new Conta();
c.depositar(100);
console.log(c.verSaldo()); // 100
console.log(c.#saldo);     // ❌ Erro


🧠 Por que usar classes?
✔ Organização do código
✔ Reutilização com herança
✔ Clareza com encapsulamento
✔ Base para usar frameworks como React, Next.js, etc.




*/