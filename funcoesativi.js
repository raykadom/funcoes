//1
function multi (a){
    return a * 2;
}
console.log(multi(2));

//2
function multi (a){
    return a * 3;
}
console.log(multi(2));

//3
function somar (a,b){
    return a + b;
}
console.log(somar(2,3));

//4
function mul (a,b){
    return a + b;
}
console.log(mul(2,3));

//5
function realParaDolar(valorReal, cotacao){
    return valorReal / cotacao 
}
console.log(realParaDolar(20,5.17).tofixed(2))

//6
function rPd(valorDolar, cotacao){
    return valorDolar / cotacao 
}
console.log(DolarParareal(10,5.17).tofixed(2))

//7
function calcularAumento (salario){
    return salario +(salario * 0.10)
}
console.log(calcularAumento(1468))

//8
function imparPar(numero) {
    return numero % 2 === 0;
}
console.log(imparPar(4)); 
console.log(imparPar(5)); 

//9
function de1ate10() {
    for (let i = 1; i <= 10; i++) {
        console.log(i);
    }
}

//10
function ateolimite(limite) {
    for (let i = 1; i <= limite; i++) {
        console.log(i);
    }
}

//11
function somarate10() {
    let soma = 0;

    for (let i = 1; i <= 10; i++) {
        soma += i;
    }

    return soma;
}

//12
function contarpares() {
    let contador = 0;

    for (let i = 1; i <= 10; i++) {
        if (i % 2 === 0) {
            contador++;
        }
    }

    return contador;
}

//13
function tabuada(numero) {
    for (let i = 1; i <= 10; i++) {
        console.log(numero + " x " + i + " = " + (numero * i));
    }
}

//14
function contagemRegressiva(inicio) {
    for (let i = inicio; i >= 0; i--) {
        console.log(i);
    }
}

//15
function numero27() {
    for (let i = 1; i <= 50; i++) {
        if (i === 27) {
            console.log("número 27 encontrado!");
            return;
        }
    }
}

//16
function somarpares(limite) {
    let soma = 0;

    for (let i = 1; i <= limite; i++) {
        if (i % 2 === 0) {
            soma += i;
        }
    }

    return soma;
}

//17
function contarImpares(limite) {
    let contador = 0;

    for (let i = 1; i <= limite; i++) {
        if (i % 2 !== 0) {
            contador++;
        }
    }

    return contador;
}

//18
function media (a){
    return a + b / 2;
}
console.log(media(24,12));
//19
function quadra (a){
    return a * a;
}
console.log(quadra(2));





