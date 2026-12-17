type No = {
    valor: Number | null;
    esquerda: Number| No | null;
    direita: Number| No | null
}

const novoNo: No = {
    valor: 12,
    esquerda: 0,
    direita: 14
}