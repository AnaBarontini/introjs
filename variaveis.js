let nome = "Ana"; //Variável que armazena uma String
const idade = 17; //Variável que armazena um número
var cidade = "Santo André"; //Variável que armazena uma String

// (const) = variável que não é possível mudar o valor dela no meio do código

// (var) = variável que é possível mudar o valor dela no meio do código

// (let) = (var) porém mais atualizado, por conta que o var vai ser descontinuado

//Mostrar a variável nome no terminal
console.log(nome);

//MOstrar uma frase com todas as variáveis criadas
console.log("O meu nome é " + nome + ", eu tenho "+ idade + " anos " + "e eu nasci em " + cidade);

console.log(`O meu nome é ${nome}, eu tenho ${idade} anos e eu nasci em ${cidade}`);

//Variáveis Boolean
let estaChovendo = false; // Variável Boolean que indica que está falso o valor
let taNublado = true; // Variável Boolean que indica que está verdadeiro o valor

//Variáveis Undefined
let marca;
console.log(marca);

//Variável Null
let endereco = null;

//Tipo primitivo da Variável
//typeof
console.log(typeof idade);