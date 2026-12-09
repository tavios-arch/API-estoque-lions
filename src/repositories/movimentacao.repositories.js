import Movimentacao from "../models/movimentacao.model.js";

async function cadastrar(dados) {
    return await Movimentacao.create(dados);
}

async function listar() {
    return await Movimentacao.find();
}

async function listarPorId(id) {
    return await Movimentacao.findById(id);
}

async function atualizarPorId(id, dados) {
    return await Movimentacao.findByIdAndUpdate(id, dados, {
        new: true,
        runValidators: true
    });
}

const MovimentacaoRepository = {
    cadastrar,
    listar,
    listarPorId,
    atualizarPorId
};

export default MovimentacaoRepository;