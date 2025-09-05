//calcular a idade em meses 
let idade = 36;
let idadeMeses = idade *12;
//console.log(`${idadeMeses} mese`);

//expressoes
let saldo = 10;
let saldoPositivo = saldo >=0
//console.log(saldoPositivo);

let produto = ['Coca-Cola', 3.50];
//o nome do produto é igual a coca-cola
let ehCoca = produto[3] == 'Coca-Cola';
console.log(ehCoca)

//eu tenho dinheiro para compra uma coca
let daPraComprar = saldo >=produto[1];
console.log(daPraComprar);

//ternario
let msg = daPraComprar == true ? 'Opa, vou comprar o produto!' : 'Ahh,infelimente voce não tem saldo';
console.log(msg);

//dado um numero, diga se ele é positivo ou **negativo ou posivo**
let numero = -5;
let positivoOuNegativo = numero >=0 ? 'positivo': 'negativo'
console.log(positivoOuNegativo);

//dado o valor da media, mostra se o aluno está **"Aprovado" ('>=7')  ou **"Reprovado"**
let resultado = 7;
let AprovadoOuReprovado = resultado >=5 ? 'Parabens!!, voce foi aprovado': 'Ahh, voce foi reprovado';
console.log(AprovadoOuReprovado);

//dado o nome do usario e senha fixos
let senha = 5010
let validar = senha ==501015 ? 'erro no login': "acesso negado "
let okay= validar= true? 'login okay': "deu certo"
console.log(okay)

//dado um numero,diga se ele e **par' ou 'impar**
let number = 5
let ehpar=number%2==0? 'par' : 'impar'
console.log(ehpar)

//dado um ano qualquer, diga se ele e bissexto ()
let ano = 2025
let ehBissexto=ano%4==0? 'É bissexto' : 'Nao e bissexto'
console.log(ehBissexto)

//dado o nome do usario e senha fixos, exibir '"Login OKAY" ou '"Acesso negado"'
let senhaDigitada = '123mudar';
let autenticacao= senhaDigitada == 'SenhaSecreta' ? 'Usuario Autenticado' : 'Senha Invalida';
console.log(autenticacao)

//dados que o usuario digitou
let usario= 'nicoli'
let senh= 'minhasenha**'
let usuariologado = usario =='nicoli' && senh =='password' ? 'Bem vindo' : 'Usuaeio ou senha inavalidps'
console.log = (usuariologado)

//algoritmos que calcule um desconto de 10% caso o pagamento seja feito via pix 
let valorProduto = 1000; 
//formas de pagamento (pix,credito);
let FormaPgto = 'pix';
let desconto= FormaPgto == 'pix' ? valorProduto * 0.10: 0
cpnsole.log('O valor do desconto e' + desconto)