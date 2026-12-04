import { useState, type ChangeEvent, type FormEvent } from 'react';
import type { Livro, LivroDados } from '../types.ts';

interface Props {
  livro: Livro | null;
  onSalvar: (dados: LivroDados) => void;
  onCancelar: () => void;
}

interface Campos {
  titulo: string;
  autor: string;
  isbn: string;
  anoPublicacao: string;
  quantidadeTotal: string;
}

function camposIniciais(livro: Livro | null): Campos {
  return {
    titulo: livro?.titulo ?? '',
    autor: livro?.autor ?? '',
    isbn: livro?.isbn ?? '',
    anoPublicacao: livro ? String(livro.anoPublicacao) : '',
    quantidadeTotal: livro ? String(livro.quantidadeTotal) : '1',
  };
}

export default function LivroForm({ livro, onSalvar, onCancelar }: Props) {
  const [campos, setCampos] = useState<Campos>(camposIniciais(livro));

  function alterar(evento: ChangeEvent<HTMLInputElement>) {
    setCampos({ ...campos, [evento.target.name]: evento.target.value });
  }

  function enviar(evento: FormEvent) {
    evento.preventDefault();
    onSalvar({
      titulo: campos.titulo,
      autor: campos.autor,
      isbn: campos.isbn,
      anoPublicacao: Number(campos.anoPublicacao),
      quantidadeTotal: Number(campos.quantidadeTotal),
    });
  }

  return (
    <form onSubmit={enviar} className="formulario cartao">
      <h3>{livro ? 'Editar livro' : 'Novo livro'}</h3>
      <input name="titulo" placeholder="Título" value={campos.titulo} onChange={alterar} />
      <input name="autor" placeholder="Autor" value={campos.autor} onChange={alterar} />
      <input
        name="isbn"
        placeholder="ISBN (10 ou 13 dígitos)"
        value={campos.isbn}
        onChange={alterar}
      />
      <input
        name="anoPublicacao"
        type="number"
        placeholder="Ano de publicação"
        value={campos.anoPublicacao}
        onChange={alterar}
      />
      <input
        name="quantidadeTotal"
        type="number"
        placeholder="Quantidade"
        value={campos.quantidadeTotal}
        onChange={alterar}
      />
      <div className="acoes">
        <button type="submit">Salvar</button>
        <button type="button" className="secundario" onClick={onCancelar}>
          Cancelar
        </button>
      </div>
    </form>
  );
}
