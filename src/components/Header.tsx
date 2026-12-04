import type { Aba, Usuario } from '../types.ts';

interface Props {
  usuario: Usuario;
  aba: Aba;
  onTrocarAba: (aba: Aba) => void;
  onSair: () => void;
}

export default function Header({ usuario, aba, onTrocarAba, onSair }: Props) {
  return (
    <header className="topo">
      <div>
        <strong>Biblioteca</strong>
        <span className="usuario">
          {usuario.nome} ({usuario.papel})
        </span>
      </div>
      <nav>
        <button
          className={aba === 'livros' ? 'ativo' : ''}
          onClick={() => onTrocarAba('livros')}
        >
          Livros
        </button>
        <button
          className={aba === 'emprestimos' ? 'ativo' : ''}
          onClick={() => onTrocarAba('emprestimos')}
        >
          Empréstimos
        </button>
        <button className="secundario" onClick={onSair}>
          Sair
        </button>
      </nav>
    </header>
  );
}
