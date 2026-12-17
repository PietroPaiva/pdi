class Banco {
    private filaBancos: number[] = [] 
    private senha: number  = 0
    

    public chegarNaFila(){
        this.filaBancos.push(++this.senha)
    }

    public atenderPrimeiro(){
        const clienteAgora = this.filaBancos.shift()
        return clienteAgora
    }

    public exibirFila(){
        console.log(this.filaBancos)
    }

}

const b1 = new Banco()

b1.chegarNaFila()
b1.chegarNaFila()
b1.chegarNaFila()
b1.exibirFila()

const chamada = b1.atenderPrimeiro()
console.log(chamada)
b1.exibirFila()