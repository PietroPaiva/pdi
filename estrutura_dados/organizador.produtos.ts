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

    constructor(raiz: NoProduto){
        this.raiz = raiz
    }

    inserir(nome: string, preco: number){
        if(this.raiz === null){
            this.raiz = new NoProduto(nome, preco, null, null )
            } else {
                const produtos = new ArvoreProduto(this.raiz)
                produtos.
            }
    }


}








const no2 = new NoProduto("pilha", 20, null, null)
const no3 = new NoProduto("teclado", 200, null, null)

const no1 = new NoProduto("mouse", 150, no2 , no3)


