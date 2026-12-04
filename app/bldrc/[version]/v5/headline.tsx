import type { ReactNode } from "react";

interface IHeadline {
  id: number | string;
  isPicture: boolean;
  isLogo: boolean;
  title: ReactNode;
  text: ReactNode;
}

const headlineClassName =
  "font-sans text-[24px] md:text-[28px] 2md:text-[34px] font-bold uppercase leading-[120%] text-white";

const subheadlineClassName =
  "font-mulish text-[16px] md:text-[18px] 2md:text-[20px] font-normal leading-[135%] text-white";

const description = (
  <p className={subheadlineClassName}>
    Descubra quais padrões invisíveis travam o seu financeiro e aprenda
    como superá-los na Última Edição do Resgate dos Otimistas.
  </p>
);

export const Headline: IHeadline[] = [
  {
    id: "h0",
    isPicture: false,
    isLogo: true,
    title: (
      <h1 className={headlineClassName}>
        Faça seu diagnóstico
        <br className="hidden 2md:inline" />{" "}
        de dependência
        <br className="hidden 2md:inline" />{" "}
        emocional gratuito
      </h1>
    ),
    text: description,
  },

  {
    id: "h1",
    isPicture: false,
    isLogo: true,
    title: (
      <h1 className={headlineClassName}>
        Faça seu diagnóstico
        <br className="hidden 2md:inline" />{" "}
        de dependência
        <br className="hidden 2md:inline" />{" "}
        emocional gratuito
      </h1>
    ),
    text: (
      <p className={subheadlineClassName}>
        Descubra como aumentar seu nível de Permissão
        <br className="hidden 2md:inline" />{" "}
        e entrar em 2026 com resultados reais nas
        <br className="hidden 2md:inline" />{" "}
        finanças, nos relacionamentos e na saúde.
      </p>
    ),
  },

  {
    id: "h2",
    isPicture: false,
    isLogo: true,
    title: (
      <h1 className={headlineClassName}>
        Tem gente que estudou
        <br className="hidden 2md:inline" />{" "}
        menos, errou mais e
        <br className="hidden 2md:inline" />{" "}
        mesmo assim ganha
        <br className="hidden 2md:inline" />{" "}
        mais do que você.
      </h1>
    ),
    text: (
      <p className={subheadlineClassName}>
        Isso tem uma explicação – e você precisa
        <br className="hidden 2md:inline" />{" "}
        descobrir qual é se quiser que 2027 seja
        <br className="hidden 2md:inline" />{" "}
        finalmente um ano bem-sucedido.
      </p>
    ),
  },

  {
    id: "h3",
    isPicture: false,
    isLogo: true,
    title: (
      <h1 className={headlineClassName}>
        Prepare-se para criar uma
        <br className="hidden 2md:inline" />{" "}
        blindagem real na sua vida
        <br className="hidden 2md:inline" />{" "}
        financeira, emocional e
        <br className="hidden 2md:inline" />{" "}
        física – e parar de travar
        <br className="hidden 2md:inline" />{" "}
        no mesmo lugar em 2027.
      </h1>
    ),
    text: null,
  },

  {
    id: "h4",
    isPicture: false,
    isLogo: true,
    title: (
      <h1 className={headlineClassName}>
        Pare de assistir
        <br className="hidden 2md:inline" />{" "}
        pessoas que sabem
        <br className="hidden 2md:inline" />{" "}
        menos do que você
        <br className="hidden 2md:inline" />{" "}
        ganharem mais.
      </h1>
    ),
    text: (
      <p className={subheadlineClassName}>
        Se 2026 passou e sua vida continua
        <br className="hidden 2md:inline" />{" "}
        praticamente igual, o problema não é falta
        <br className="hidden 2md:inline" />{" "}
        de esforço, mas de Permissão.
      </p>
    ),
  },

  {
    id: "h5",
    isPicture: false,
    isLogo: true,
    title: (
      <h1 className={headlineClassName}>
        Tem gente menos preparada
        <br className="hidden 2md:inline" />{" "}
        vivendo melhor que você.
        <br className="hidden 2md:inline" />{" "}
        E isso não é injustiça.
      </h1>
    ),
    text: (
      <p className={subheadlineClassName}>
        Descubra quais padrões invisíveis travam o seu financeiro e aprenda
        como superá-los no Blindado 2027.
      </p>
    ),
  },
];