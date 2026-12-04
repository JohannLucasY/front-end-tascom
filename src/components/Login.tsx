import { useState, type FormEvent } from 'react';
import { api, mensagemDeErro } from '../api.ts';
import Mensagem from './Mensagem.tsx';

interface Props {
  onEntrar: (token: string) => void;
}

export default function Login({ onEntrar }: Props) {
  const [modoCadastro, setModoCadastro] = useState(false);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');

  async function enviar(evento: FormEvent) {
    evento.preventDefault();
    setErro('');
    setSucesso('');
    try {
      if (modoCadastro) {
        await api('/auth/cadastro', { metodo: 'POST', corpo: { nome, email, senha } });
        setSucesso('Cadastro feito! Agora faça login.');
        setModoCadastro(false);
      } else {
        const { access_token } = await api<{ access_token: string }>('/auth/login', {
          metodo: 'POST',
          corpo: { email, senha },
        });
        onEntrar(access_token);
      }
    } catch (e) {
      setErro(mensagemDeErro(e));
    }
  }

  return (
    <div className="caixa-login">
      <h1>Biblioteca</h1>
      <h2>{modoCadastro ? 'Criar conta' : 'Entrar'}</h2>

      <form onSubmit={enviar} className="formulario">
        {modoCadastro && (
          <input placeholder="Nome" value={nome} onChange={(e) => setNome(e.target.value)} />
        )}
        <input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />
        <button type="submit">{modoCadastro ? 'Cadastrar' : 'Entrar'}</button>
      </form>

      <Mensagem texto={erro} />
      <Mensagem texto={sucesso} tipo="sucesso" />

      <button className="link" onClick={() => setModoCadastro(!modoCadastro)}>
        {modoCadastro ? 'Já tenho conta' : 'Não tem conta? Cadastre-se'}
      </button>
    </div>
  );
}
