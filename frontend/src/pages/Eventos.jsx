import { useEffect, useState } from 'react';
import api from '../services/api';

function Eventos() {
    const [eventos, setEventos] = useState([]);
    const [categorias, setCategorias] = useState([]);
    const [formulario, setFormulario] = useState({
        titulo: '',
        descricao: '',
        data: '',
        horario: '',
        local: '',
        vagas: '',
        categoria_id: ''
    });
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
            } else {
                await api.post('/eventos', dados);
            }

            setFormulario({
                titulo: '',
                descricao: '',
                data: '',
                horario: '',
                local: '',
                vagas: '',
                categoria_id: ''
            });

            setEditando(null);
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
    }

    async function excluirEvento(id) {
        if (!window.confirm('Deseja excluir este evento?')) return;

        try {
            await api.delete(`/eventos/${id}`);
            carregarDados();
        } catch (erro) {
            alert('Erro ao excluir evento.');
        }
    }

    return (
        <div>
            <h1>Eventos</h1>

            <form onSubmit={salvarEvento}>
                <input
                    name="titulo"
                    placeholder="Título do evento"
                    value={formulario.titulo}
                    onChange={atualizarCampo}
                    required
                />

                <input
                    name="descricao"
                    placeholder="Descrição"
                    value={formulario.descricao}
                    onChange={atualizarCampo}
                />

                <input
                    type="date"
                    name="data"
                    value={formulario.data}
                    onChange={atualizarCampo}
                    required
                />

                <input
                    type="time"
                    name="horario"
                    value={formulario.horario}
                    onChange={atualizarCampo}
                    required
                />

                <input
                    name="local"
                    placeholder="Local"
                    value={formulario.local}
                    onChange={atualizarCampo}
                    required
                />

                <input
                    type="number"
                    name="vagas"
                    placeholder="Quantidade de vagas"
                    value={formulario.vagas}
                    onChange={atualizarCampo}
                    min="1"
                    required
                />

                <select
                    name="categoria_id"
                    value={formulario.categoria_id}
                    onChange={atualizarCampo}
                    required
                >
                    <option value="">Selecione uma categoria</option>

                    {categorias.map((categoria) => (
                        <option key={categoria.id} value={categoria.id}>
                            {categoria.nome}
                        </option>
                    ))}
                </select>

                <button type="submit">
                    {editando ? 'Atualizar evento' : 'Cadastrar evento'}
                </button>
            </form>

                        <h2>Eventos cadastrados</h2>
            {eventos.length === 0 && (
    <p className="lista-vazia">Nenhum evento cadastrado.</p>
)}

            <div className="lista-cards">
                {eventos.map((evento) => (
                    <div key={evento.id} className="card-evento">
                        <h3>{evento.titulo}</h3>
                        <p>{evento.descricao}</p>
                        <p>Data: {evento.data.split('T')[0].split('-').reverse().join('/')}</p>
                        <p>Horário: {evento.horario.slice(0, 5)}</p>
                        <p>Local: {evento.local}</p>
                        <p>Vagas: {evento.vagas}</p>
                        <p>Categoria: {evento.categoria_nome}</p>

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