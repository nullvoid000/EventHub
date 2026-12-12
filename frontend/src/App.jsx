import { useState } from 'react';
import Categorias from './pages/Categorias';
import Eventos from './pages/Eventos';
import './App.css';

function App() {
    const [pagina, setPagina] = useState('eventos');

    return (
        <div>
            <header className="cabecalho">
                <div>
                    <h1>EventHub</h1>
                    <p>Gerenciamento de eventos acadêmicos</p>
                </div>

                <nav>
                    <button
                        className={pagina === 'eventos' ? 'ativo' : ''}
                        onClick={() => setPagina('eventos')}
                    >
                        Eventos
                    </button>

                    <button
                        className={pagina === 'categorias' ? 'ativo' : ''}
                        onClick={() => setPagina('categorias')}
                    >
                        Categorias
                    </button>
                </nav>
            </header>

            <main>
                {pagina === 'categorias' ? (
                    <Categorias />
                ) : (
                    <Eventos />
                )}
            </main>
        </div>
    );
}

export default App;