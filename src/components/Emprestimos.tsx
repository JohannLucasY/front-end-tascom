import { useEffect, useState } from 'react';
import { api, formatarData, mensagemDeErro } from '../api.ts';
import type { Emprestimo } from '../types.ts';
import Mensagem from './Mensagem.tsx';

interface Props {
  admin: boolean;
}

function situacao(emprestimo: Emprestimo) {
  if (emprestimo.dataDevolucao) return { texto: 'Devolvido', classe: 'ok' };
  if (new Date(emprestimo.dataPrevistaDevolucao) < new Date()) {
    return { texto: 'Atrasado', classe: 'atrasado' };
  }
  return { texto: 'Em aberto', classe: 'aberto' };
}

export default function Emprestimos({ admin }: Props) {
  const [emprestimos, setEmprestimos] = useState<Emprestimo[]>([]);
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');

  useEffect(() => {
    carregar();
  }, []);

  async function carregar() {
    try {
      setEmprestimos(await api<Emprestimo[]>('/emprestimos'));
    } catch (e) {
      setErro(mensagemDeErro(e));
    }
  }

  async function devolver(emprestimo: Emprestimo) {
    setErro('');
    setSucesso('');
    try {
      await api(`/emprestimos/${emprestimo.id}/devolucao`, { metodo: 'PATCH' });
      setSucesso(`"${emprestimo.livro.titulo}" devolvido.`);
      carregar();
    } catch (e) {
      setErro(mensagemDeErro(e));
    }
  }

  return (
    <section>
      <h2>{admin ? 'Todos os empréstimos' : 'Meus empréstimos'}</h2>

      <Mensagem texto={erro} />
      <Mensagem texto={sucesso} tipo="sucesso" />

      {emprestimos.length === 0 ? (
        <p>Nenhum empréstimo.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Livro</th>
              {admin && <th>Usuário</th>}
              <th>Emprestado em</th>
              <th>Devolver até</th>
              <th>Devolvido em</th>
              <th>Situação</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {emprestimos.map((emprestimo) => {
              const { texto, classe } = situacao(emprestimo);
              return (
                <tr key={emprestimo.id}>
                  <td>{emprestimo.livro?.titulo}</td>
                  {admin && <td>{emprestimo.usuario?.nome}</td>}
                  <td>{formatarData(emprestimo.dataEmprestimo)}</td>
                  <td>{formatarData(emprestimo.dataPrevistaDevolucao)}</td>
                  <td>{formatarData(emprestimo.dataDevolucao)}</td>
                  <td>
                    <span className={`etiqueta ${classe}`}>{texto}</span>
                  </td>
                  <td>
                    {!emprestimo.dataDevolucao && (
                      <button onClick={() => devolver(emprestimo)}>Devolver</button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </section>
  );
}
