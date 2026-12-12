import { useEffect, useState } from 'react';
import api from '../services/api';

function Categorias() {
    const [categorias, setCategorias] = useState([]);
    const [nome, setNome] = useState('');
    const [descricao, setDescricao] = useState('');
    const [editando, setEditando] = useState(null);

    async function carregarCategorias() {
        try {
            const resposta = await api.get('/categorias');
            setCategorias(resposta.data);
        } catch (erro) {
            alert('Erro ao carregar categorias.');
        }
    }

    useEffect(() => {
        carregarCategorias();
    }, []);

    async function salvarCategoria(e) {
        e.preventDefault();

        try {
            const dados = { nome, descricao };

            if (editando) {
                await api.put(`/categorias/${editando}`, dados);
            } else {
                await api.post('/categorias', dados);
            }

            setNome('');
            setDescricao('');
            setEditando(null);
            carregarCategorias();
        } catch (erro) {
            alert('Erro ao salvar categoria.');
        }
    }

    function editarCategoria(categoria) {
        setNome(categoria.nome);
        setDescricao(categoria.descricao || '');
        setEditando(categoria.id);
    }

    async function excluirCategoria(id) {
        if (!window.confirm('Deseja excluir esta categoria?')) return;

        try {
            await api.delete(`/categorias/${id}`);
            carregarCategorias();
        } catch (erro) {
            alert('Erro ao excluir categoria. Verifique se existem eventos vinculados.');
        }
    }

    return (
        <div>
            <h1>Categorias</h1>

            <form onSubmit={salvarCategoria}>
                <input
                    type="text"
                    placeholder="Nome da categoria"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Descrição"
                    value={descricao}
                    onChange={(e) => setDescricao(e.target.value)}
                />

                <button type="submit">
                    {editando ? 'Atualizar' : 'Cadastrar'}
                </button>
            </form>

            <h2>Categorias cadastradas</h2>
            {categorias.length === 0 && (
    <p className="lista-vazia">Nenhuma categoria cadastrada.</p>
)}

            <div className="lista-cards">
                {categorias.map((categoria) => (
                    <div key={categoria.id} className="card-categoria">
                        <strong>{categoria.nome}</strong>
                        <p>{categoria.descricao}</p>

                        <button onClick={() => editarCategoria(categoria)}>
                            Editar
                        </button>

                        <button onClick={() => excluirCategoria(categoria.id)}>
                            Excluir
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Categorias;