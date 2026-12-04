import { useState, useEffect, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { getAll, Repository as RepositoryData } from "./Repositories.service";
import SectionHeader from "../../components/SectionHeader";
import Reveal from "../../components/Reveal";
import Icon from "../../components/Icon";
import config from "../../config";
import Repository from "./Repository";

const INITIAL_LIMIT = 6;
const CACHE_KEY = "gh-repos";
const CACHE_TTL = 1000 * 60 * 30; // 30 min — evita bater no limite anônimo (60/h)

type Status = "loading" | "ready" | "error";

const actionBase =
  "inline-flex items-center gap-2.5 py-3 px-[22px] rounded-xl text-sm font-semibold cursor-pointer transition-[transform,border-color,color] duration-200 ease-[var(--ease)]";

const clean = (repos: RepositoryData[]) =>
  repos
    .filter(
      (repo) =>
        !repo.fork &&
        repo.name.toLowerCase() !== config.github.name.toLowerCase()
    )
    .sort(
      (a, b) =>
        b.stargazers_count - a.stargazers_count ||
        new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime()
    );

const readCache = (): RepositoryData[] | null => {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      Array.isArray(parsed.data) &&
      Date.now() - parsed.at < CACHE_TTL
    ) {
      return parsed.data as RepositoryData[];
    }
  } catch {
    /* cache corrompido ou indisponível — ignora e refaz o fetch */
  }
  return null;
};

const writeCache = (data: RepositoryData[]) => {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data }));
  } catch {
    /* storage cheio ou bloqueado — segue sem cache */
  }
};

const Repositories = () => {
  const { t } = useTranslation();
  // Hidrata do cache de forma lazy para não disparar setState dentro do effect.
  const [repositories, setRepositories] = useState<RepositoryData[]>(
    () => readCache() ?? []
  );
  const [status, setStatus] = useState<Status>(() =>
    repositories.length > 0 ? "ready" : "loading"
  );
  const [expanded, setExpanded] = useState(false);

  const load = useCallback(async () => {
    setStatus("loading");
    try {
      const cleaned = clean(await getAll());
      setRepositories(cleaned);
      setStatus("ready");
      writeCache(cleaned);
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    // Sem cache válido (status inicial "loading") buscamos uma vez. Os setState
    // ficam na continuação assíncrona, nunca síncronos dentro do effect.
    if (status !== "loading") return;
    let active = true;
    getAll()
      .then((data) => {
        if (!active) return;
        const cleaned = clean(data);
        setRepositories(cleaned);
        setStatus("ready");
        writeCache(cleaned);
      })
      .catch((error) => {
        if (!active) return;
        console.error(error);
        setStatus("error");
      });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const visible = expanded
    ? repositories
    : repositories.slice(0, INITIAL_LIMIT);
  const hasMore = repositories.length > INITIAL_LIMIT;

  return (
    <section
      id="repositories"
      className="w-full max-w-[980px] mx-auto py-24 px-6 scroll-mt-20 flex flex-col gap-9"
    >
      <SectionHeader
        eyebrow={t("home.repositorie.title")}
        title={t("home.repositorie.heading")}
      />

      {status === "loading" && (
        <div className="grid grid-cols-2 gap-[18px] max-[720px]:grid-cols-1">
          {Array.from({ length: INITIAL_LIMIT }).map((_, index) => (
            <div
              key={index}
              className="h-[150px] rounded-[var(--radius)] bg-surface border border-border animate-pulse"
              aria-hidden="true"
            />
          ))}
        </div>
      )}

      {status === "error" && (
        <div className="flex flex-col items-center gap-4 py-10 text-center">
          <p className="text-sm text-text-muted">{t("home.repositorie.error")}</p>
          <button
            className={`${actionBase} text-text bg-surface border border-border-strong hover:-translate-y-0.5 hover:border-accent hover:text-accent`}
            type="button"
            onClick={load}
          >
            {t("home.repositorie.retry")}
            <Icon size="small">arrow</Icon>
          </button>
        </div>
      )}

      {status === "ready" && (
        <div className="grid grid-cols-2 gap-[18px] max-[720px]:grid-cols-1">
          {visible.map((repository, index) => (
            <Repository
              key={repository.id}
              repository={repository}
              delay={(index % INITIAL_LIMIT) * 60}
            />
          ))}
        </div>
      )}

      {status === "ready" && hasMore && (
        <Reveal className="flex justify-center gap-3.5 flex-wrap mt-2.5">
          <button
            className={`${actionBase} text-text bg-surface border border-border-strong hover:-translate-y-0.5 hover:border-accent hover:text-accent`}
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
          >
            {expanded
              ? t("home.repositorie.showLess")
              : t("home.repositorie.showMore")}
            <Icon size="small">{expanded ? "minus" : "plus"}</Icon>
          </button>
          <a
            className={`${actionBase} text-bg bg-accent border border-accent hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-12px_rgba(47,91,255,0.6)]`}
            href={`${config.github.url}${config.github.name}`}
            target="_blank"
            rel="noreferrer"
          >
            <Icon size="small">github</Icon>
            {t("home.repositorie.viewGithub")}
          </a>
        </Reveal>
      )}
    </section>
  );
};

export default Repositories;
