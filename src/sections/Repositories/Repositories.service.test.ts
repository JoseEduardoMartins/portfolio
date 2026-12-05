import { beforeEach, describe, expect, it, vi } from "vitest";
import http from "../../config/http/github";
import { github } from "../../config/config";
import {
  getAll,
  cleanRepositories,
  type Repository,
} from "./Repositories.service";

vi.mock("../../config/http/github", () => ({
  default: { get: vi.fn() },
}));

const mockedGet = vi.mocked(http.get);

describe("Repositories.service getAll", () => {
  beforeEach(() => {
    mockedGet.mockReset();
  });

  it("requests the configured user's repos and returns the data", async () => {
    const repos = [{ id: 1, name: "portfolio" }] as Repository[];
    mockedGet.mockResolvedValue({ data: repos });

    const result = await getAll();

    expect(mockedGet).toHaveBeenCalledWith(`/users/${github.name}/repos`, {
      params: { per_page: 100, sort: "updated" },
    });
    expect(result).toEqual(repos);
  });

  it("propagates request errors", async () => {
    mockedGet.mockRejectedValue(new Error("network down"));

    await expect(getAll()).rejects.toThrow("network down");
  });
});

const makeRepo = (over: Partial<Repository>): Repository => ({
  id: 0,
  name: "repo",
  description: null,
  html_url: "",
  language: null,
  stargazers_count: 0,
  forks_count: 0,
  fork: false,
  pushed_at: "2020-01-01T00:00:00Z",
  ...over,
});

describe("Repositories.service cleanRepositories", () => {
  it("removes forks and the profile repo, then sorts by stars and recency", () => {
    const input = [
      makeRepo({ id: 1, name: "popular-fork", fork: true, stargazers_count: 99 }),
      makeRepo({ id: 2, name: github.name, stargazers_count: 50 }),
      makeRepo({
        id: 3,
        name: "one-star-old",
        stargazers_count: 1,
        pushed_at: "2024-01-01T00:00:00Z",
      }),
      makeRepo({ id: 4, name: "ten-stars", stargazers_count: 10 }),
      makeRepo({
        id: 5,
        name: "one-star-new",
        stargazers_count: 1,
        pushed_at: "2025-06-01T00:00:00Z",
      }),
    ];

    const result = cleanRepositories(input);

    // sem fork (1) nem o repo de perfil (2); 10★ primeiro, e entre os de 1★
    // o de commit mais recente (5) vem antes do antigo (3).
    expect(result.map((repo) => repo.id)).toEqual([4, 5, 3]);
  });

  it("matches the profile repo case-insensitively", () => {
    const input = [makeRepo({ id: 9, name: github.name.toUpperCase() })];
    expect(cleanRepositories(input)).toHaveLength(0);
  });
});
