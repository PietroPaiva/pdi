type ListNode = {
    value: string,
    next: ListNode | null
}

const pietro: ListNode = { value: "pietro", next: null }
const carla: ListNode = { value: "Carla", next: pietro }
const bruno: ListNode = { value: "Bruno", next: carla }
const ana: ListNode = { value: "Ana", next: bruno }




const eva: ListNode = {value: "eva", next: ana}

let atual: ListNode | null = eva
while (atual !== null){
    console.log(atual.value)
    atual = atual.next
}

function tamanho(atual: ListNode | null){
    while (atual !== null){
    console.log(atual.value)
    atual = atual.next
}}
