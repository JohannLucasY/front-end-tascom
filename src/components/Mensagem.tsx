interface Props {
  texto: string;
  tipo?: 'erro' | 'sucesso';
}

export default function Mensagem({ texto, tipo = 'erro' }: Props) {
  if (!texto) return null;
  return <p className={`mensagem ${tipo}`}>{texto}</p>;
}
