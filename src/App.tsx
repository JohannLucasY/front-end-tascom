import { useEffect, useState } from 'react';
import { api } from './api.ts';
import type { Aba, Usuario } from './types.ts';
import Login from './components/Login.tsx';
import Header from './components/Header.tsx';
import Livros from './components/Livros.tsx';
import Emprestimos from './components/Emprestimos.tsx';

export default function App() {
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [aba, setAba] = useState<Aba>('livros');

  useEffect(() => {
    if (!token) return;
    api<Usuario>('/auth/perfil')
      .then(setUsuario)
      .catch(() => sair());
  }, [token]);

  function entrar(novoToken: string) {
    localStorage.setItem('token', novoToken);
    setToken(novoToken);
  }

  function sair() {
    localStorage.removeItem('token');
    setToken(null);
    setUsuario(null);
    setAba('livros');
  }

  if (!token) return <Login onEntrar={entrar} />;
  if (!usuario) return <p className="centro">Carregando...</p>;

  const admin = usuario.papel === 'admin';

  return (
    <div className="container">
      <Header usuario={usuario} aba={aba} onTrocarAba={setAba} onSair={sair} />
      {aba === 'livros' ? <Livros admin={admin} /> : <Emprestimos admin={admin} />}
    </div>
  );
}
