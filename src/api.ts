type Metodo = 'GET' | 'POST' | 'PATCH' | 'DELETE';

interface Opcoes {
  metodo?: Metodo;
  corpo?: unknown;
}

interface ErroApi {
  statusCode: number;
  message: string | string[];
  error: string;
}

/**
 * Único lugar que conversa com a API.
 * Envia o token salvo e transforma qualquer erro em uma mensagem em texto.
 */
export async function api<T = void>(caminho: string, { metodo = 'GET', corpo }: Opcoes = {}): Promise<T> {
  const token = localStorage.getItem('token');
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  const resposta = await fetch(caminho, {
    method: metodo,
    headers,
    body: corpo ? JSON.stringify(corpo) : undefined,
  });

  if (resposta.status === 204) return undefined as T;

  const dados: unknown = await resposta.json().catch(() => null);

  if (!resposta.ok) {
    const mensagem = (dados as ErroApi | null)?.message ?? 'Erro ao falar com o servidor';
    throw new Error(Array.isArray(mensagem) ? mensagem.join('; ') : mensagem);
  }

  return dados as T;
}

export function mensagemDeErro(erro: unknown): string {
  return erro instanceof Error ? erro.message : 'Erro inesperado';
}

export function formatarData(data: string | null): string {
  return data ? new Date(data).toLocaleDateString('pt-BR') : '-';
}
