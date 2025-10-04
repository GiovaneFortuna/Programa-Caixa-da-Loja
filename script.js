/*
Nosso programa deve ler a data de vencimento e  o valor de uma conta. Caso a conta esteja em atraso, o programa deve calcular o valor da multa e dos juros a serem acrescentados ao valor total. 

O codigo HTML contém um novo tipo de campo HTML e outra forma de exibir uma resposta ao usuário. 

*/

/* COMENTARIO SOBRE A APPLICAÇÃO

Vamos aos comentarios sobre esse programa. Iniciamos pela definição das constantes que definem a taxa de multa e dos juros a ser aplicada sobre as contas em atraso. Na sequencia, mantemos a forma padrão que adotamos, criando uma referência aos elementos  que são manipulados pelo script e validando o preenchimento dos campos de entrada. Em seguida, instanciamos dois objetos do tipo Date(), um para manter a data atual e outro para conter a data de vencimento da conta a ser paga. 

Usamos o método split() para dividir a data em partes e, na sequencia, modificamos cada um dos atributos da data de vencimento. Depois subtraímos as duas datas (hoje - vencto), o que gera um número em milissegundos, o qual, é dividido por 86400000, retorna o numero de dias entre as duas datas. Com ele , calculamos a multa e os juros a serem adicionados ao total que deve ser pagao pelo cliente.


*/

const TAXA_MULTA = 2 / 100; // multa por atraso 

const TAXA_JUROS = 0.33 / 100; // juros por dia de atraso

function calcularMultaJuros() {
  
  // cria referencia aos elementos da pagina
  let inDataVenc = document.getElementById("inDataVenc");
  let inValor = document.getElementById("inValor");
  let outMulta = document.getElementById("outMulta");
  let outJuros = document.getElementById("outJuros");
  let outTotal = document.getElementById("outTotal");
  
  //obtém os conteúdos dos campos de entrada
  let dataVenc = inDataVenc.value;
  let valor = Number(inValor.value);
  
  // valida o preenchimento dos campos
  if (dataVenc == "" || valor == 0 || isNaN(valor)) {
    //alert("Informe os dados da conta correto...");
    inDataVenc.focus();
    return;
  }
  
  let hoje = new Date();
  let vencto = new Date();
  
  let partes = dataVenc.split("-");
  vencto.setDate(Number(partes[2]));
  vencto.setMonth(Number(partes[1]) - 1);
  vencto.setFullYear(Number(partes[0]));
  
  let atraso = hoje - vencto;
  
  let multa = 0;
  let juros = 0;
  
  if(atraso > 0) {
    let dias = Math.round(atraso / 86400000);
    
    multa = valor * TAXA_MULTA;
    juros = (valor * TAXA_JUROS) * dias;
  }
  
  let total = valor + multa + juros;
  
  outMulta.value = multa.toFixed(2);
  outJuros.value = juros.toFixed(2);
  outTotal.value = total.toFixed(2);
}

let btCalcular = document.getElementById("btCalcular");
btCalcular.addEventListener("click", calcularMultaJuros);


function limparCampos(){
  location.reload();
}
var btNovaConta = document.getElementById("btNovaConta");
btNovaConta.addEventListener("click", limparCampos);