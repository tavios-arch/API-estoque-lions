export function criarErro(mensagem, status) {
    const Erro = new Error(mensagem);
    erro.status = status;
    return erro;
}