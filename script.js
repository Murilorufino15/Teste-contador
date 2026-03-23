/*

// getElementByID
//o ID funciona como se fosse um cpf para uma tag (é unico)
const titulo = document.getElementById("titulo").innerText
const valor = document.getElementById("titulo")

console.log(titulo)
console.log(valor)

//querySelector
const titulo = document.querySelector("#titulo") // chamando ID -> nome_id

const paragrafo = document.querySelector(".paragrafo"); // chamando clases -> .nome_classe

const tituloH2 = document.querySelector("h2") //Chamando tags -> h2

console.log(titulo)
console.log(paragrafo)
console.log(tituloH2)

//querySelectirALL -> Usamos para listar todos os elementos que correspondem ao seletor que chamamos
const elementos = document.querySelectorAll(".texto");
console.log(elementos)

// Percorrendo a lista
elementos.forEach((elemento) =>{
    console.log(elemento.innerText)
})

// Alterando textos
const itens = document.querySelectorAll(".texto");

// innerText -> trocamos o texto que está dentro da tag
itens.forEach((item)=> {
    item.innerText = "Alterado"
})

// innerHTML -> trocamos as tags
itens.forEach((item) => {
    item.innerHTML = "<h2>Item</h2>"
})

itens.forEach((item) =>{

    item.style.color ="#0000ff"
})

// Eventos com JS 
// O quê são eventos? Ações do usuário.

//Botao de click
const botao = document.getElementById("btn")

botao.addEventListener("click",() => {
    alert("Você clicou!")
})

// Evento de digitação (input / keyup)



*/
//const campo = document.getElementById("campo")

//const resultado = document.getElementById("resultado");
/*
campo.addEventListener("input", ()=>{
    resultado.innerText = campo.value;// resultado recebe o valor digitado em tempo real.
})

// evento keyup -> dispara ao soltar a tecla

campo.addEventListener("keyup", ()=>{
    resultado.innerText = campo.value;
    console.log("Tecla pressionada")
})

// Evento de mouse
const elemento = document.getElementById("troca-cor");

// mouseover -> quando passar o mouse por cime
elemento.addEventListener("mouseover", ()=>{
    elemento.style.backgroundColor ="#ff0000"
})

//mouseout -> quando o mouse sai
elemento.addEventListener("mouseout", () =>{
    elemento.style.backgroundColor ="#0000ff"
})

// pegar a posição do mouse
document.addEventListener("mousemove",(evento) =>{
    console.log("Posição x: ", evento.clientX,"Posição y:", evento.clientY)
})

// Evento de formulário (submit)
const form = document.getElementById("form");

//comportamento padrão de um formulário é recarregar a pagina.
form.addEventListener("submit", (evento) =>{
    evento.preventDefault();// impedo o comportamento padrão

    const nome = document.getElementById("nome").value;
    console.log("Nome: ", nome);
})

//Criando elementos na página.
const novoElemento = document.createElement("p");// cria o elemento.
novoElemento.innerText = "Elemento novo criado";// cria um texto no elemento.

const form = document.getElementById("form");
form.appendChild(novoElemento); // estamos adicionando um elemento filho (p) dentro do pai (form).

const botao= document.createElement("button");
botao.innerText = "Excluir elemento";
form.appendChild(botao); 

botao.addEventListener("click", (e) => {
    e.preventDefault();
    novoElemento.remove(); // remove o elemento criado.
})

//Adicionando itens a uma lista apartir de um input
const input = document.getElementById("input");
const botao = document.getElementById("add");
const lista = document.getElementById("lista");

botao.addEventListener("click", (e) => {
    const valor = input.value; // pega o valor digitado na caixinha

    const li = document.createElement("li")
    li.innerText = valor; 
    lista.appendChild(li);

    input.value = "";
})

*/
let numero = 0;

const contador = document.getElementById("contador");
const botao = document.getElementById("butao");

botao.addEventListener("click",() => {
    numero++;
    contador.innerText = numero;
}) 