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
      <div className="w-full max-w-[450px] md:max-w-[450px] mx-auto md:mx-0 flex flex-col gap-2 md:gap-5">
        <span className="text-[#F5C43F] font-bold font-battambang text-base md:text-[22px] leading-snug">
          Workshop prático, online e gratuito
        </span>

        <h1 className="font-battambang font-bold text-white text-[22px] leading-[1.3] md:text-[30px] md:leading-[1.33]">
          DESCUBRA COMO SE LIVRAR DO QUE TE IMPEDIU DE FAZER O QUE VOCÊ
          GOSTARIA DE TER FEITO EM 2026, MAS NÃO FEZ, MESMO SABENDO COMO FAZER
        </h1>
      </div>
    ),
    text: (
      <p className="font-mulish w-full max-w-[450px] md:max-w-[450px] mx-auto md:mx-0 text-[#F4F0E1] text-[18px] leading-[1.4] md:text-2xl md:leading-[1.3]">
        Se você não aplicar esse programa, seu ano novo vai ser roubado de novo!
      </p>
    ),
  },

  {
    id: "h2",
    isPicture: false,
    isLogo: true,
    title: (
      <div className="w-full max-w-[450px] md:max-w-[486px] mx-auto md:mx-0 flex flex-col gap-2 md:gap-2">
        <span className="text-[#F5C43F] font-bold font-mulish text-base md:text-[22px] leading-snug">
          Workshop prático, online e gratuito
        </span>

        <h1 className="font-battambang font-bold text-white text-[22px] leading-[1.3] md:text-[30px] md:leading-[1.3]">
          DESCUBRA COMO SE LIVRAR DO QUE TE IMPEDIU DE FAZER O QUE VOCÊ
          GOSTARIA DE TER FEITO EM 2026, MAS NÃO FEZ, MESMO SABENDO COMO FAZER
        </h1>
      </div>
    ),
    text: (
      <p className="font-mulish w-full max-w-[450px] md:max-w-[486px] mx-auto md:mx-0 text-[#F4F0E1] text-[18px] leading-[1.4] md:text-2xl md:leading-[1.3]">
        Se você não aplicar esse programa, seu ano novo vai ser roubado de novo!
      </p>
    ),
  },

  {
    id: "h3",
    isPicture: false,
    isLogo: true,
    title: (
      <div className="w-full max-w-[450px] md:max-w-[486px] mx-auto md:mx-0 flex flex-col gap-2 md:gap-2">
        <span className="text-[#F5C43F] font-bold font-mulish text-base md:text-[22px] leading-snug">
          Workshop prático, online e gratuito
        </span>

        <h1 className="font-battambang font-bold text-white text-[22px] leading-[1.3] md:text-[32px] md:leading-[1.3]">
          DESCUBRA COMO SE LIVRAR DO QUE TE IMPEDIU DE FAZER O QUE VOCÊ
          GOSTARIA DE TER FEITO EM 2026, MAS NÃO FEZ, MESMO SABENDO COMO FAZER
        </h1>
      </div>
    ),
    text: (
      <p className="font-mulish w-full max-w-[450px] md:max-w-[486px] mx-auto md:mx-0 text-[#F4F0E1] text-[18px] leading-[1.4] md:text-2xl md:leading-[1.3]">
        Se você não aplicar esse programa, seu ano novo vai ser roubado de novo!
      </p>
    ),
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
    text: description,
  },
];