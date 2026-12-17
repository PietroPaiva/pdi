class FilaBanco{
    private fila: string[] = [] 

    chegouNaFila(nome: string){
        this.fila.push(nome)
    }

    serAtendido(){
        this.fila.shift()
    }

    mostrarFila(){
        console.log(this.fila)
    }

}

const filinha = new FilaBanco()
filinha.chegouNaFila("Raul")
filinha.chegouNaFila("Bento")
filinha.chegouNaFila("Maria")

filinha.serAtendido()
filinha.mostrarFila()
