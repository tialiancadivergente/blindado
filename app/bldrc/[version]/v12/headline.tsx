import type { ReactNode } from "react";

interface IHeadline {
  id: number | string;
  isPicture: boolean;
  isLogo: boolean;
  title: ReactNode;
  text: ReactNode;
}

const headlineClassName =
  "w-full font-teramo font-bold text-[clamp(23px,6.25vw,30px)] md:text-[clamp(22px,2.369271vw,45.49px)] leading-[108%] md:leading-[104%] tracking-[-0.01em] text-white text-left";

const subheadlineClassName =
  "w-full [font-family:'TikTok_Sans',sans-serif] font-normal text-[clamp(12px,3.333333vw,16px)] md:text-[clamp(12px,0.9375vw,18px)] leading-[150%] tracking-normal !text-[#BDBDBD] text-left";

export const Headline: IHeadline[] = [
  {
    id: "h1",
    isPicture: false,
    isLogo: true,
    title: (
      <h1 className={headlineClassName}>
        Se você deu o seu
        <br className="md:hidden" />{" "}
        melhor em 2026 e ainda
        <br className="md:hidden" />{" "}
        assim não foi mais longe,
        <br className="md:hidden" />{" "}
        talvez tenha faltado{" "}
        <span className="text-[#D5AC61]">
          o
          <br className="md:hidden" />{" "}
          terceiro elemento.
        </span>
      </h1>
    ),
    text: (
      <p className={subheadlineClassName}>
        Menos de 4% dos brasileiros conseguem
        <br className="md:hidden" />{" "}
        desbloquear o terceiro elemento
        <br className="md:hidden" />{" "}
        <strong className="font-semibold !text-[#D5AC61]">
          (PERMISSÃO).
        </strong>{" "}
        Descubra como desbloquear
        <br className="md:hidden" />{" "}
        o seu com o{" "}
        <strong className="font-semibold !text-white">
          Diagnóstico de Dependência
          <br className="md:hidden" />{" "}
          Emocional gratuito
        </strong>{" "}
        no 2027 Blindado.
      </p>
    ),
  },
];