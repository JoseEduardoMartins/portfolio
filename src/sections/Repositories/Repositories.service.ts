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

const getAll = async (): Promise<Repository[]> => {
  const response = await http.get<Repository[]>(`/users/${github.name}/repos`, {
    // A API anônima pagina em 30 por padrão; pedimos o máximo (100) já ordenado
    // pelos commits mais recentes.
    params: { per_page: 100, sort: "updated" },
  });
  return response.data;
};

export { getAll };
