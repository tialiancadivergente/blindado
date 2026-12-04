import type { ReactNode } from "react";

interface IHeadline {
  id: number | string;
  isPicture: boolean;
  isLogo: boolean;
  title: ReactNode;
  text: ReactNode;
}

const headlineClassName =
  "font-battambang font-bold uppercase text-[#081F24] text-[length:calc(var(--hero-unit)*21.68)] leading-[calc(var(--hero-unit)*32.52)] tracking-[0.05em]";

const subheadlineClassName =
  "font-mulish font-normal text-[#081F24] text-[length:calc(var(--hero-unit)*20.45)] leading-[calc(var(--hero-unit)*27.26)]";

export const Headline: IHeadline[] = [
  {
    id: "h1",
    isPicture: false,
    isLogo: true,
    title: (
      <h1 className={headlineClassName}>
        DESCUBRA COMO SE LIVRAR DO QUE TE IMPEDIU DE FAZER O QUE VOC<span className="relative inline-block"><span className="sr-only">Ê</span><span aria-hidden="true">E<span className="absolute left-1/2 top-[0.12em] w-[0.30em] h-[0.30em] border-t-[0.12em] border-l-[0.12em] border-current -translate-x-1/2 rotate-45" /></span></span> GOSTARIA DE TER FEITO EM 2026, MAS NÃO FEZ, MESMO SABENDO COMO FAZER.
      </h1>
    ),
    text: (
      <p className={subheadlineClassName}>
        Se você não aplicar esse programa, seu ano novo vai ser roubado de novo!
      </p>
    ),
  },
];