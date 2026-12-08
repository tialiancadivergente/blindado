import type { ReactNode } from "react";

interface IHeadline {
  id: number | string;
  isPicture: boolean;
  isLogo: boolean;
  title: ReactNode;
  text: ReactNode;
}

const headlineClassName =
  "w-full font-teramo font-bold text-[clamp(23px,7.5vw,32px)] md:text-[45.49px] leading-[115%] md:leading-[104%] tracking-[-0.01em] text-white text-center md:text-left";

const subheadlineClassName =
  "w-full [font-family:'TikTok_Sans',sans-serif] font-normal text-[clamp(12px,3.35vw,16px)] md:text-[20px] leading-[150%] tracking-normal text-white text-center md:text-left";

export const Headline: IHeadline[] = [
  {
    id: "h1",
    isPicture: false,
    isLogo: true,
    title: (
      <h1 className={headlineClassName}>
        Cuidado para não
        <br className="md:hidden" />{" "}
        cair
        <br className="hidden md:inline" />{" "}
        em 2027 nas
        <br className="md:hidden" />{" "}
        três
        <br className="hidden md:inline" />{" "}
        <span className="text-[#D5AC61]">
          Armadilhas
          <br className="md:hidden" />{" "}
          Emocionais
        </span>
        <br className="hidden md:inline" />{" "}
        que
        <br className="md:hidden" />{" "}
        travaram seu 2026.
      </h1>
    ),
    text: (
      <p className={subheadlineClassName}>
        Milhares de pessoas vão começar o ano
        <br className="md:hidden" />{" "}
        fazendo um{" "}
        <strong className="font-semibold">
          Diagnóstico de Dependência
          <br className="md:hidden" />{" "}
          Emocional gratuito
        </strong>{" "}
        para não cometer
        <br className="md:hidden" />{" "}
        os mesmos erros. Seja um deles.
      </p>
    ),
  },
];