

const vetor = new Array(10);

for (let i = 0; i < vetor.length; i++) {
    vetor[i] =   Math.floor(Math.random() * 10) * vetor.length;
    console.log(vetor[i])
}


var aux = 0;
console.log("Ordenado")
for (let i = 0; i < vetor.length - 1; i++) {
    for (let j = i + 1; j < vetor.length; j++) {
        if (vetor[i] > vetor[j]) {
         aux = vetor[j]
         vetor[j] = vetor[i]
         vetor[i] = aux   
        }
        
    }

    
    console.log(vetor[i])
    
}

