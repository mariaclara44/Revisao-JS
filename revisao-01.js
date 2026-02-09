const pessoa = {
    nome: "Maria",
    idade: 17,
    falar: function() {
        console.log("Meu nome é " + this.nome, "e tenho " + this.idade, "anos");
    }
};

pessoa.falar();

// Function 2 

const usuario = {
    nome: "Maria",
    logar: function() {
        setTimeout(() => {
            console.log("Olá " + this.nome, "você está logado");
            
        })
    }
};

usuario.logar();


//Function 3 
const pessoa01 = {
    nome: "Maria",
    falar() {
        console.log("Meu nome é " + this.nome);
        
    }
};

pessoa01.falar()