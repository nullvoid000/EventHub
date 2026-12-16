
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

    function limparFormulario() {
        setNome('');
        setDescricao('');
        setEditando(null);
    }

    async function salvarCategoria(e) {
        e.preventDefault();

        try {
            const dados = { nome, descricao };

            if (editando) {
                await api.put(`/categorias/${editando}`, dados);
                alert('Categoria atualizada com sucesso!');
            } else {
                await api.post('/categorias', dados);
                alert('Categoria cadastrada com sucesso!');
            }

            limparFormulario();
            carregarCategorias();
        } catch (erro) {
            alert('Erro ao salvar categoria.');
        }
    }

    function editarCategoria(categoria) {
        setNome(categoria.nome);
        setDescricao(categoria.descricao || '');
        setEditando(categoria.id);

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    async function excluirCategoria(id) {
        if (!window.confirm('Deseja excluir esta categoria?')) return;

        try {
            await api.delete(`/categorias/${id}`);

            if (editando === id) {
                limparFormulario();
            }

            alert('Categoria excluída com sucesso!');
            carregarCategorias();
        } catch (erro) {
            alert('Erro ao excluir categoria. Verifique se existem eventos vinculados.');
        }
    }

    return (
        <div>
            <h1>Categorias</h1>

            <h2>{editando ? 'Editar categoria' : 'Nova categoria'}</h2>

            <form onSubmit={salvarCategoria}>
                <label className="campo-formulario">
                    Nome da categoria
                    <input
                        type="text"
                        placeholder="Ex.: Palestras"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        required
                    />
                </label>

                <label className="campo-formulario">
                    Descrição
                    <input
                        type="text"
                        placeholder="Descrição da categoria"
                        value={descricao}
                        onChange={(e) => setDescricao(e.target.value)}
                    />
                </label>

                <div className="acoes-formulario">
                    <button type="submit">
                        {editando ? 'Atualizar categoria' : 'Cadastrar categoria'}
                    </button>

                    {editando && (
                        <button
                            type="button"
                            className="botao-cancelar"
                            onClick={limparFormulario}
                        >
                            Cancelar
                        </button>
                    )}
                </div>
            </form>

            <h2>Categorias cadastradas ({categorias.length})</h2>

            {categorias.length === 0 && (
                <p className="lista-vazia">
                    Nenhuma categoria cadastrada.
                </p>
            )}

            <div className="lista-cards">
                {categorias.map((categoria) => (
                    <div key={categoria.id} className="card-categoria">

                        <strong>{categoria.nome}</strong>

                        <p>{categoria.descricao || 'Sem descrição.'}</p>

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
