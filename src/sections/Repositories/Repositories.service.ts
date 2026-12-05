import { github } from "../../config/config";
import http from "../../config/http/github";

export interface Repository {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  pushed_at: string;
  topics?: string[];
}

/**
 * Remove forks e o próprio repositório de perfil (mesmo nome do usuário) e
 * ordena por estrelas e, como desempate, pelo commit mais recente.
 */
const cleanRepositories = (repos: Repository[]): Repository[] =>
  repos
    .filter(
      (repo) =>
        !repo.fork &&
        repo.name.toLowerCase() !== github.name.toLowerCase()
    )
    .sort(
      (a, b) =>
        b.stargazers_count - a.stargazers_count ||
        new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime()
    );

const getAll = async (): Promise<Repository[]> => {
  const response = await http.get<Repository[]>(`/users/${github.name}/repos`, {
    // A API anônima pagina em 30 por padrão; pedimos o máximo (100) já ordenado
    // pelos commits mais recentes.
    params: { per_page: 100, sort: "updated" },
  });
  return response.data;
};

export { getAll, cleanRepositories };
