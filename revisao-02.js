//Exercício 1: O Método Básico

const calculadora = {
    valor: 0,
    adicionar: function(num) {
        this.valor += num;
       console.log("O valor é: " + this.valor);
       
    }
};

calculadora.adicionar(10);
console.log(calculadora.valor); // Deve exibir: 10

//  Exercício 2: O Problema do Callback (setTimeout)

const pet = {
    nome: "Rex",
    latir: function() {
        setTimeout(() => {
            console.log(this.nome + " latia: Au Au!");
        }, 1000);
    }
};

pet.latir(); // Atualmente exibe: "undefined latia: Au Au!"


//Exercício 3: O Erro da Arrow Function no Objeto

const carro = {
    marca: "Toyota",
    exibirMarca() { // a Arrow Function não é usado com o "this"
        console.log("A marca do carro é: " + this.marca);
    }
};

carro.exibirMarca(); // Exibe: "A marca do carro é: undefined"


//Exercício 4: O Contador com setInterval

function Relogio() {
    this.segundos = 0;

    setInterval(() => {
        this.segundos++;
        console.log("Segundos passados: " + this.segundos);
    }), 1000;
}

const meuRelogio = new Relogio(); 
// Dica: Ao instanciar, ele deve começar a contar 1, 2, 3...


//Exercício 5: Refatorando o "Truque Antigo"

const usuario = {
    username: "dev_javascript",
    tags: ['js', 'programação', 'web'],
    listarTags: function() {
        var self = this; // O "truque antigo"
        this.tags.forEach((tag) => {
            console.log(self.username + " marcou a tag: " + tag);
        });
    }
};

usuario.listarTags();


