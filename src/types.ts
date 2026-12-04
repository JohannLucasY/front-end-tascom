export type Papel = 'admin' | 'usuario';

export interface Usuario {
  id: number;
  nome: string;
  email: string;
  papel: Papel;
  criadoEm: string;
}

export interface Livro {
  id: number;
  titulo: string;
  autor: string;
  isbn: string;
  anoPublicacao: number;
  quantidadeTotal: number;
  quantidadeDisponivel: number;
  criadoEm: string;
}

export interface LivroDados {
  titulo: string;
  autor: string;
  isbn: string;
  anoPublicacao: number;
  quantidadeTotal: number;
}

export interface Emprestimo {
  id: number;
  livroId: number;
  usuarioId: number;
  livro: Livro;
  usuario: Usuario;
  dataEmprestimo: string;
  dataPrevistaDevolucao: string;
  dataDevolucao: string | null;
}

export type Aba = 'livros' | 'emprestimos';
