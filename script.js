
let numeroAleatorio = 0;
let tentativas = 0;
let maximoTentativas = 5;

let msg = ""

function recarregar(){
    
    numeroAleatorio = Number(parseInt((Math.random() * 100)+1));
    console.log(numeroAleatorio);
        
};

recarregar();

function chutar() 
{   
    let chute = parseInt(document.getElementById('palpite').value);

    while(maximoTentativas >= 0)
        {       
            
            if(chute < 1 || chute > 100)
                {
                alert("Numero inválido");
                return;
                };
                
                if(chute > numeroAleatorio && maximoTentativas > 1)
                    {
                    tentativas++;
                    maximoTentativas--;
                    msg = "O número secreto é menor";
                    document.getElementById('dicasResultados').textContent = msg;
                    document.getElementById('tentativas').textContent = `${tentativas}ª Tentativa de 5!`;
                    if (maximoTentativas > 1){
                        document.getElementById('maximoTentativas').textContent = `Restam somente mais ${maximoTentativas} tentativas`;
                    }else{
                        document.getElementById('maximoTentativas').textContent = `Ultima tentativa`;
                    };            
                    break;
                    }

                else if(chute < numeroAleatorio && maximoTentativas > 1)
                    {
                    tentativas++;
                    maximoTentativas--;
                    msg = "O número secreto é maior";
                    document.getElementById('dicasResultados').textContent = msg;
                    document.getElementById('tentativas').textContent = `${tentativas}ª Tentativa de 5!`
                        if (maximoTentativas > 1)
                            {
                            document.getElementById('maximoTentativas').textContent = `Restam somente mais ${maximoTentativas} tentativas`;
                            }
                        else
                            {
                            document.getElementById('maximoTentativas').textContent = `Ultima tentativa`;
                            };
                    break;
                    }

                else if(chute == numeroAleatorio && maximoTentativas > 1)
                    {
                    document.getElementById('dicasResultados').textContent = "";
                    document.getElementById('tentativas').textContent = "";
                    document.getElementById('maximoTentativas').textContent = "";
                    document.getElementById('palpite').value = "";
                    msg = `Você acertou! Com ${tentativas + 1} tentativas, você descobriu o número secreto do jogo!`;
                    console.log(msg);
                    tentativas = 0;
                    maximoTentativas = 5;
                    recarregar();
                    alert(msg);
                    break;
                    }

                else
                    {
                    document.getElementById('dicasResultados').textContent = "";
                    document.getElementById('tentativas').textContent = "";
                    document.getElementById('maximoTentativas').textContent = "";
                    document.getElementById('palpite').value = "";
                    msg = `Você Perdeu`;
                    console.log(msg);
                    tentativas = 0;
                    maximoTentativas = 5;
                    recarregar();
                    alert(msg);
                    break;
                    };

        }
        
}
