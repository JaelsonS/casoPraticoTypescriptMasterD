import type { IServicoApi, IDadosProjeto } from '../types';

const BASE_API = '/api';

class ServicoApi implements IServicoApi {
  private async requisicao<T>(url: string, opcoes?: RequestInit): Promise<T> {
    const resposta = await fetch(`${BASE_API}${url}`, {
      headers: { 'Content-Type': 'application/json' },
      ...opcoes,
    });

    if (!resposta.ok) {
      const mensagem = await resposta.text().catch(() => 'Erro desconhecido');
      throw new Error(`Erro na API (${resposta.status}): ${mensagem}`);
    }

    if (resposta.status === 204) return undefined as T;
    return resposta.json() as Promise<T>;
  }

  async obterProjetos(): Promise<IDadosProjeto[]> {
    return this.requisicao<IDadosProjeto[]>('/projetos');
  }

  async obterProjeto(id: string): Promise<IDadosProjeto> {
    return this.requisicao<IDadosProjeto>(`/projetos/${id}`);
  }

  async criarProjeto(projeto: Omit<IDadosProjeto, 'id'>): Promise<IDadosProjeto> {
    return this.requisicao<IDadosProjeto>('/projetos', {
      method: 'POST',
      body: JSON.stringify(projeto),
    });
  }

  async atualizarProjeto(id: string, projeto: Partial<IDadosProjeto>): Promise<IDadosProjeto> {
    return this.requisicao<IDadosProjeto>(`/projetos/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(projeto),
    });
  }

  async excluirProjeto(id: string): Promise<void> {
    await this.requisicao<void>(`/projetos/${id}`, { method: 'DELETE' });
  }
}

export const servicoApi = new ServicoApi();
