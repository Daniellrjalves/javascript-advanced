/*
🔐 Lidando com Erros em JavaScript: try & catch
No JavaScript, erros podem acontecer por diversos motivos: uma API que não responde, 
um dado que não existe, ou uma lógica mal formulada. Para tratar esses erros sem quebrar
a aplicação, usamos try e catch.

🧱 Estrutura básica

try {
  // Código que pode gerar erro
} catch (erro) {
  // Código executado se ocorrer um erro
}
💡 Exemplo simples

try {
  const resultado = 10 / 0;
  console.log(resultado.toFixed(2));
} catch (erro) {
  console.log("Ocorreu um erro:", erro.message);
}
🧪 Exemplo com erro real

try {
  let usuario = JSON.parse('{ nome: "Daniel" }'); // JSON inválido
} catch (erro) {
  console.log("Erro ao fazer o parse:", erro.message);
}
Saída:


Erro ao fazer o parse: Unexpected token n in JSON at position 2
🔁 finally (opcional)

try {
  // algo que pode dar errado
} catch (erro) {
  // lidar com o erro
} finally {
  // sempre executa, com ou sem erro
}



💬 Quando usar try/catch?
Use quando:

Você está lidando com dados externos (ex: APIs, arquivos, banco de dados).

Quer evitar que um erro quebre todo o programa.

Precisa de tratamento específico de erros.

Evite:

Usar try/catch como solução para lógica mal escrita.

Encapsular código demais (só onde pode dar erro).








*/