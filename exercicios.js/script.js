// Verificador de número positivo ou negativo 

let numero = prompt("Digite um número: ");
numero = Number(numero); 

if (numero > 0) {
    console.log("O número é positivo.");
} else if(numero < 0) {
    console.log("O número é negativo");
} else {
    console.log("O número é zero")
}

// Verificador de marioridade

let idade = prompt("Digite sua idade:");
idade = Number(idade);

if (idade >= 18) {
    console.log("Você é maior de idade.");
} else {
    console.log("Você é menor de idade.");
}

// Exibir número de 1 até 10

for (let i = 1; i <= 10; i++) {
    console.log(i)
}

// Tabuada de número 

let numeber = 7; 
for (let i = 1; i <=10; i++){
    console.log(`${numero} x ${i} = ${numero * i}`);
}


// contagem de 10 até 1
let i = 10;

while(i >= 1) {
    console.log(i);
    i--;
}

// Simulando senha
let senha
do {
    senha = prompt("Digite sua senha:");
} while (senha !== "1205");
console.log("Acesso permitido!")

// Funçao para somar dois números
function somar(a, b) {
    return a + b;
} 
console.log(somar(5, 3));

// Arrow Function
const ehPar = (n) => n % 2 === 0;

console.log(ehPar(4));
console.log(ehPar(7))

// Função + laço
function somarAte(n) {
    let soma = 0;
    for(let i = 1; i <=n; i++){
        soma += i;
    }
    return soma;
}

console.log(somarAte(8));

// Função +if/else
function ehPrimo(n) {
    if (n <= 1) return false; 
    for (let i = 2; i < n; i++) {
        if (n % i === 0) {
            return false;
        }
    }

    return true;
}

console.log(ehPrimo(5));
console.log(ehPrimo(2));
console.log(ehPrimo(12));