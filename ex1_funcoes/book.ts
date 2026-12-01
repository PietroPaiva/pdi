type Book = {
    id: number,
    name: string,
    isLoan: boolean
}

const b1: Book = {
    id: 2,
    name: "Branca de Greve",
    isLoan: false
}
const b2: Book = {
    id: 3,
    name: "Down Quixote",
    isLoan: true
}

const b3: Book = {
    id: 1,
    name: "Três Porcos",
    isLoan: false
}

const bookList: Book[] = [b1,b2,b3]

type Clients = {
    name: string,
    numberBooks: number
}

const c1: Clients = {
    name: "Pietro",
    numberBooks: 0
}

const c2: Clients = {
    name: "Matheus",
    numberBooks: 0
}

function livrosDisponiveis(bookList: Book[]){
    const disponiveis = bookList.filter((b) => !b.isLoan)
    return disponiveis
}

function buscarLivro(bookList: Book[], id: number){
    const achado = bookList.find((b) => b.id === id)
    if (achado){
        return achado
    } else {
        throw new Error("Livro não encontrado")
    }
}

function emprestarLivro(bookList: Book[])

console.log(livrosDisponiveis(bookList))
console.log(buscarLivro(bookList, 11))