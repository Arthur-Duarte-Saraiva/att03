let ValorTotal = window.prompt("Digite o Valor Total do Produto");
let Entrada = Number(window.prompt("Digite o Valor de Entrada"));
let percentual = Number(window.prompt("Digite o percentual de juros"));
let numero = Number(window.prompt("Digite o número de parcelas"));
            
            let Restante = ValorTotal - Entrada
            let juros = Restante * percentual/100
            let parcela = Restante + juros
            let RESULTADO = parcela / numero

window.document.writeln(`Valor Total do Produto: ${ValorTotal} <br/> Valor de Entrada Posto: ${Entrada} <br/> Percentual de Juros Posto: ${percentual} <br/> Número de Parcelas Posto: ${numero} <br/> <br/>
    O Valor Restante Após a Entrada: ${Restante} <br/> O Valor Total dos Juros Aplicados: ${juros} <br/> O Valor de Cada Parcela: ${parcela} <br/> RESULTADO FINAL: ${RESULTADO}`)