import { useEffect, useState } from 'react';
import { api, mensagemDeErro } from '../api.ts';
import type { Livro, LivroDados } from '../types.ts';
import LivroForm from './LivroForm.tsx';
import Mensagem from './Mensagem.tsx';

interface Props {
  admin: boolean;
}

export default function Livros({ admin }: Props) {
  const [livros, setLivros] = useState<Livro[]>([]);
  const [editando, setEditando] = useState<Livro | 'novo' | null>(null);
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');

  useEffect(() => {
    carregar();
  }, []);

  async function carregar() {
    try {
      setLivros(await api<Livro[]>('/livros'));
    } catch (e) {
      setErro(mensagemDeErro(e));
    }
  }

  async function executar(acao: () => Promise<void>, textoSucesso: string) {
    setErro('');
    setSucesso('');
    try {
      await acao();
      setSucesso(textoSucesso);
      carregar();
    } catch (e) {
      setErro(mensagemDeErro(e));
    }
  }

  function emprestar(livro: Livro) {
    executar(
      () => api('/emprestimos', { metodo: 'POST', corpo: { livroId: livro.id } }),
      `"${livro.titulo}" emprestado! Devolva em até 14 dias.`,
    );
  }

  function remover(livro: Livro) {
    if (!confirm(`Remover "${livro.titulo}"?`)) return;
    executar(() => api(`/livros/${livro.id}`, { metodo: 'DELETE' }), 'Livro removido.');
  }

  function salvar(dados: LivroDados) {
    const novo = editando === 'novo';
    executar(
      async () => {
        await api(novo || !editando ? '/livros' : `/livros/${editando.id}`, {
          metodo: novo ? 'POST' : 'PATCH',
          corpo: dados,
        });
        setEditando(null);
      },
      novo ? 'Livro cadastrado.' : 'Livro atualizado.',
    );
  }

  return (
    <section>
      <div className="titulo-secao">
        <h2>Livros</h2>
        {admin && !editando && <button onClick={() => setEditando('novo')}>+ Novo livro</button>}
      </div>

      <Mensagem texto={erro} />
      <Mensagem texto={sucesso} tipo="sucesso" />

      {editando && (
        <LivroForm
          livro={editando === 'novo' ? null : editando}
          onSalvar={salvar}
          onCancelar={() => setEditando(null)}
        />
      )}

      {livros.length === 0 ? (
        <p>Nenhum livro cadastrado.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Título</th>
              <th>Autor</th>
              <th>Ano</th>
              <th>ISBN</th>
              <th>Disponíveis</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {livros.map((livro) => (
              <tr key={livro.id}>
                <td>{livro.titulo}</td>
                <td>{livro.autor}</td>
                <td>{livro.anoPublicacao}</td>
                <td>{livro.isbn}</td>
                <td>
                  {livro.quantidadeDisponivel} / {livro.quantidadeTotal}
                </td>
                <td className="acoes">
                  <button
                    onClick={() => emprestar(livro)}
                    disabled={livro.quantidadeDisponivel === 0}
                  >
                    Emprestar
                  </button>
                  {admin && (
                    <>
                      <button className="secundario" onClick={() => setEditando(livro)}>
                        Editar
                      </button>
                      <button className="perigo" onClick={() => remover(livro)}>
                        Remover
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
