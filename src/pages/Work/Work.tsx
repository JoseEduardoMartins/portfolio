import { useTranslation } from "react-i18next";
import PageHeader from "../../components/PageHeader";
import Reveal from "../../components/Reveal";
import SectionHeader from "../../components/SectionHeader";
import WorkCard from "../../components/WorkCard";
import Repositories from "../../sections/Repositories";
import works, { workCategories } from "../../data/works";
import useDocumentMeta from "../../hooks/useDocumentMeta";

// Uma seção por categoria (na ordem de workCategories), pulando as vazias.
const sections = workCategories
  .map((category) => ({
    category,
    items: works.filter((work) => work.category === category),
  }))
  .filter((section) => section.items.length > 0);

const chipClass =
  "inline-flex items-center gap-2 py-2 px-3.5 text-[13.5px] font-medium text-text-muted bg-surface border border-border rounded-full transition-colors duration-200 ease-[var(--ease)] hover:border-accent hover:text-accent";

const Work = () => {
  const { t } = useTranslation();
  useDocumentMeta({
    title: t("seo.work.title"),
    description: t("seo.work.description"),
  });

  return (
    <div className="w-full">
      <div className="max-w-[980px] mx-auto px-6 pt-[calc(70px+clamp(3rem,8vw,6rem))] flex flex-col gap-[clamp(2.5rem,6vw,4rem)]">
        <PageHeader
          eyebrow={t("pages.work.eyebrow")}
          title={t("pages.work.title")}
          intro={t("pages.work.intro")}
        />

        <Reveal
          as="nav"
          aria-label={t("pages.work.jumpTo")}
          className="flex flex-wrap gap-2 -mt-4"
        >
          {sections.map(({ category, items }) => (
            <a key={category} href={`#${category}`} className={chipClass}>
              {t(`pages.work.sections.${category}.eyebrow`)}
              <span className="text-[12px] text-text-dim">{items.length}</span>
            </a>
          ))}
          <a href="#repositories" className={chipClass}>
            {t("pages.work.githubChip")}
          </a>
        </Reveal>

        {sections.map(({ category, items }) => (
          <section
            key={category}
            id={category}
            aria-labelledby={`${category}-title`}
            className="scroll-mt-24 flex flex-col gap-8"
          >
            <div className="flex flex-col gap-3">
              <SectionHeader
                eyebrow={t(`pages.work.sections.${category}.eyebrow`)}
                title={t(`pages.work.sections.${category}.title`)}
                titleId={`${category}-title`}
              />
              <p className="max-w-[60ch] text-[16px] leading-[1.6] text-text-muted">
                {t(`pages.work.sections.${category}.intro`)}
              </p>
            </div>
            <div className="flex flex-col gap-8">
              {items.map((work) => (
                <WorkCard key={work.id} work={work} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <Repositories />
    </div>
  );
};

export default Work;
