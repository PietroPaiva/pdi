const pilha: string[] = []

function adicionarPrato(novoPrato: string){
    pilha.push(novoPrato)
}

function lavarPrato(){
    const limpos = pilha.pop() 
    return limpos
}

function verTopo(){
    const ultimoPrato = pilha.at(-1)
    return ultimoPrato
}



adicionarPrato("Prato1")
adicionarPrato("Prato2")
adicionarPrato("Prato3")

const pratosLavados = lavarPrato()
const topoPratos = verTopo()
lavarPrato()

console.log(pilha)
console.log(pratosLavados)

console.log(topoPratos)