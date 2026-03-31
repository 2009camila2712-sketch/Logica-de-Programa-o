Alunos = [
    [1,2,3],
    [4,5,6],
    [7,8,9]
]

for (let i = 0; i < Alunos.Length; i++) {
    let soma = 0;

    for (let j = 0; j< Alunos [i].Length; j++){
        soma += Alunos [i][j];
        }
let media = soma / Alunos [i].Length;
console.log (" A média é" , i + 1, ":", media); 
}