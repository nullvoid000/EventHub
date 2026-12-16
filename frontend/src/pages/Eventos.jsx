
import { useEffect, useState } from 'react';
import api from '../services/api';

function Eventos() {
    const formularioInicial = {
        titulo: '',
        descricao: '',
        data: '',
        horario: '',
        local: '',
        vagas: '',
        categoria_id: ''
    };

    const [eventos, setEventos] = useState([]);
    const [categorias, setCategorias] = useState([]);
    const [formulario, setFormulario] = useState(formularioInicial);
    const [editando, setEditando] = useState(null);

    async function carregarDados() {
        try {
            const [resEventos, resCategorias] = await Promise.all([
                api.get('/eventos'),
                api.get('/categorias')
            ]);

            setEventos(resEventos.data);
            setCategorias(resCategorias.data);
        } catch (erro) {
            alert('Erro ao carregar eventos e categorias.');
        }
    }

    useEffect(() => {
        carregarDados();
    }, []);

    function atualizarCampo(e) {
        setFormulario({
            ...formulario,
            [e.target.name]: e.target.value
        });
    }

    function limparFormulario() {
        setFormulario(formularioInicial);
        setEditando(null);
    }

    async function salvarEvento(e) {
        e.preventDefault();

        try {
            const dados = {
                ...formulario,
                vagas: Number(formulario.vagas),
                categoria_id: Number(formulario.categoria_id)
            };

            if (editando) {
                await api.put(`/eventos/${editando}`, dados);
                alert('Evento atualizado com sucesso!');
            } else {
                await api.post('/eventos', dados);
                alert('Evento cadastrado com sucesso!');
            }

            limparFormulario();
            carregarDados();
        } catch (erro) {
            alert('Erro ao salvar evento.');
        }
    }

    function editarEvento(evento) {
        setFormulario({
            titulo: evento.titulo,
            descricao: evento.descricao || '',
            data: evento.data.split('T')[0],
            horario: evento.horario.slice(0, 5),
            local: evento.local,
            vagas: evento.vagas,
            categoria_id: evento.categoria_id || ''
        });

        setEditando(evento.id);

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    async function excluirEvento(id) {
        if (!window.confirm('Deseja excluir este evento?')) return;

        try {
            await api.delete(`/eventos/${id}`);

            if (editando === id) {
                limparFormulario();
            }

            alert('Evento excluído com sucesso!');
            carregarDados();
        } catch (erro) {
            alert('Erro ao excluir evento.');
        }
    }

    return (
        <div>
            <h1>Eventos</h1>

            <h2>{editando ? 'Editar evento' : 'Novo evento'}</h2>

            <form onSubmit={salvarEvento}>
                <label className="campo-formulario">
                    Título do evento
                    <input
                        name="titulo"
                        placeholder="Ex.: Oficina de programação"
                        value={formulario.titulo}
                        onChange={atualizarCampo}
                        required
                    />
                </label>

                <label className="campo-formulario">
                    Descrição
                    <input
                        name="descricao"
                        placeholder="Descrição do evento"
                        value={formulario.descricao}
                        onChange={atualizarCampo}
                    />
                </label>

                <label className="campo-formulario">
                    Data
                    <input
                        type="date"
                        name="data"
                        value={formulario.data}
                        onChange={atualizarCampo}
                        required
                    />
                </label>

                <label className="campo-formulario">
                    Horário
                    <input
                        type="time"
                        name="horario"
                        value={formulario.horario}
                        onChange={atualizarCampo}
                        required
                    />
                </label>

                <label className="campo-formulario">
                    Local
                    <input
                        name="local"
                        placeholder="Local do evento"
                        value={formulario.local}
                        onChange={atualizarCampo}
                        required
                    />
                </label>

                <label className="campo-formulario">
                    Quantidade de vagas
                    <input
                        type="number"
                        name="vagas"
                        placeholder="Ex.: 30"
                        value={formulario.vagas}
                        onChange={atualizarCampo}
                        min="1"
                        required
                    />
                </label>

                <label className="campo-formulario">
                    Categoria
                    <select
                        name="categoria_id"
                        value={formulario.categoria_id}
                        onChange={atualizarCampo}
                        required
                    >
                        <option value="">
                            Selecione uma categoria
                        </option>

                        {categorias.map((categoria) => (
                            <option key={categoria.id} value={categoria.id}>
                                {categoria.nome}
                            </option>
                        ))}
                    </select>
                </label>

                <div className="acoes-formulario">
                    <button type="submit">
                        {editando ? 'Atualizar evento' : 'Cadastrar evento'}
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

            <h2>Eventos cadastrados ({eventos.length})</h2>

            {eventos.length === 0 && (
                <p className="lista-vazia">
                    Nenhum evento cadastrado.
                </p>
            )}

            <div className="lista-cards">
                {eventos.map((evento) => (
                    <div key={evento.id} className="card-evento">

                        <span className="categoria-tag">
                            {evento.categoria_nome}
                        </span>

                        <h3>{evento.titulo}</h3>

                        <p>{evento.descricao}</p>

                        <div className="informacoes-evento">
                            <p>
                                <strong>Data:</strong>{' '}
                                {evento.data.split('T')[0].split('-').reverse().join('/')}
                            </p>

                            <p>
                                <strong>Horário:</strong>{' '}
                                {evento.horario.slice(0, 5)}
                            </p>

                            <p>
                                <strong>Local:</strong> {evento.local}
                            </p>

                            <p>
                                <strong>Vagas:</strong> {evento.vagas}
                            </p>
                        </div>

                        <button onClick={() => editarEvento(evento)}>
                            Editar
                        </button>

                        <button onClick={() => excluirEvento(evento.id)}>
                            Excluir
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Eventos;
