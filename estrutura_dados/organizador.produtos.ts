class NoProduto {
    public nomeProduto: string = ""
    public preco: number = 0
    public esquerda: NoProduto | null = null
    public direita: NoProduto | null = null


    constructor(nomeProduto: string, preco: number, esquerda: NoProduto | null, direita: NoProduto | null){
    this.nomeProduto = nomeProduto;
    this.preco = preco 
    this.esquerda = esquerda
    this.direita = direita

}
}


class ArvoreProduto{
    public raiz: NoProduto | null = null


    inserir(nome: string, preco: number){
        if(this.raiz === null){
            this.raiz = new NoProduto(nome, preco, null, null )
            } else {
                let atual = this.raiz

                while (true) {
                    if (preco <= atual.preco) {
                       
                        if(atual.esquerda === null){
                            atual.esquerda = new NoProduto(nome, preco, null, null)
                            return
                        } else {
                            atual = atual.esquerda
                        }

                    } else {

                        if(atual.direita === null){
                            atual.direita = new NoProduto(nome, preco, null, null)
                            return
                        } else {
                            atual = atual.direita
                        }
                    }
                }
            }
    }

    buscar(preco: number){

        if(this.raiz ===null){
            return false
        }

        let atual = this.raiz

        while (true) {
            if (preco === atual.preco) {
                return true}

            if (preco <= atual.preco){
                if(atual.esquerda === null){
                    return false
                } else {
                    atual = atual.esquerda
                }
                } else {
                    if(atual.direita === null){
                        return false
                    } else {
                        atual = atual.direita
                    }
                }
            }
               
            }
        }

const arvore = new ArvoreProduto()
arvore.inserir("mouse", 150)
arvore.inserir("pilha", 20)
arvore.inserir("teclado", 200)
arvore.inserir("caneta", 5)
arvore.inserir("monitor", 300)
arvore.inserir("cabo", 180)

console.log(arvore.raiz?.direita?.nomeProduto)                    
console.log(arvore.raiz?.direita?.direita?.nomeProduto)           
console.log(arvore.raiz?.direita?.esquerda?.nomeProduto)          
console.log(arvore.raiz?.esquerda?.esquerda?.nomeProduto)         


