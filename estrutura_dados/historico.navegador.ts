class HNavigator{
    private abasVisitadas: string[] = []

    visitarPagina(site: string){
    this.abasVisitadas.push(site)
}

    voltarPagina(){
    if (this.abasVisitadas.length <= 1){
        throw new Error
    } else {
        this.abasVisitadas.pop()
    }

    return this.abasVisitadas.at(-1)
    
}

    mostrarPaginaAtual(){
    console.log(this.abasVisitadas.at(-1))
}



    limparHistorico(): void{
    this.abasVisitadas.length = 0
}

}

const navegadorPietro = new HNavigator()
navegadorPietro.visitarPagina("insta")
navegadorPietro.visitarPagina("X")
navegadorPietro.visitarPagina("ytb")

navegadorPietro.mostrarPaginaAtual()
navegadorPietro.voltarPagina()
navegadorPietro.mostrarPaginaAtual()
