
console.log("Atividade 1.1: Fila de Banco");
const filaAtendimento = ["Mariana","Felipe","Larissa"];

filaAtendimento.push("Rodrigo");
let excluido = filaAtendimento.shift();
console.log(`Atendido: ${excluido}\nPróximos a serem atendidos ${filaAtendimento}`);



console.log("Atividade 1.2: Pilha de Tarefas");
const tarefas = ["Lavar louça","Estudar JS"];
tarefas.unshift("Responder e-mails urgentes");
tarefas.pop();
console.log(`Total de tarefas restantes ${tarefas.length}`);




console.log("Atividade 1.3: Lista VIP");
const convidados = ["Marcos","Pedro","Beatriz","Elizabeth"];

console.log(`Lucas esta na lista? ${convidados.includes("Lucas")}`);
console.log(`Beatriz esta na lista? ${convidados.includes("Beatriz")}`);




console.log("Atividade 2.1: Disparador de E-mails")
const emails = ["david@gmail","Marcos@gmail","Pedro@gmail","Maria@gmail"];
emails.forEach((email,index) => {
    console.log(`Enviando comunicado para ${email}`);
});




console.log("Atividade 2.2: Reajuste Salarial");
const salarios = [2200,3100,1850,4500];

const salarioReajustado = salarios.map(salario => (salario * 0.1) + salario);
console.log(salarioReajustado)





console.log("Atividade 2.3: Crachás em Caixa Alta");
const nomes = ["carlos","ana","pedro"];

const nomesMaisculos = nomes.map(nome => nome.toUpperCase());
console.log(nomesMaisculos);





console.log("Atividade 3.1: Notas de Corte");
const notasEscolares = [5.5,8.0,4.0,9.5,6.5,7.0];

const aprovados = notasEscolares.filter(notasEscolares => notasEscolares >= 7.0);
console.log(aprovados);






console.log("Atividade 3.2: Busca de Administrador");
const cargos = ["estudante","monitor","coordenador","professor"];

const primeiroCargo = cargos.find(cargos => cargos.length > 9);
console.log(primeiroCargo);





console.log("Atividade 3.3: Posição no inventário");
const produtos = ["Monitor","Teclado","Mouse Gamer","Headset"];

const posicao = produtos.findIndex(produtos => produtos === "Mouse Gamer");
console.log(`Mouse gamer esta na posição ${posicao}`);





console.log("Atividade 4.1: Fechamento de Carrinho de Compras");
const carrinho = [49.90,120.00,15.50,89.90];

const totalCarrinho = carrinho.reduce((acumulador,itemAtual) => {
    return acumulador + itemAtual;
}, 0);
console.log(`O valor total do carrinho e ${totalCarrinho .toFixed(2)}`)



console.log("Atividade 4.2: Pipeline de Vendas Premium")
const valorPedidos = [30, 150, 45, 200, 80, 500];

const totalPedidos = valorPedidos.filter(valorPedidos => valorPedidos >= 100)
.map(valorPedidos => valorPedidos * 0.05)
.reduce((acumulador,itemAtual) => acumulador + itemAtual ,0);
console.log(`O total de cashback total e ${totalPedidos}`)



