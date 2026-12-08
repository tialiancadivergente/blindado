"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

export default function Biography() {
  const ButtonParticipate = ({ className = "" }: { className?: string }) => {
    return (
      <button
        type="button"
        onClick={() => document.getElementById("hero")?.scrollIntoView({ behavior: "smooth", block: "start" })}
        className={`w-full min-h-[clamp(44px,12.08vw,58px)] lg:min-h-[clamp(48px,3.333vw,64px)] rounded-[11px] text-[#121212] font-teramo font-bold text-[clamp(13px,3.33vw,16px)] lg:text-[clamp(10px,0.85vw,16px)] py-3 px-4 lg:px-2 transition-all hover:brightness-110 bg-[linear-gradient(135deg,#D5AC61_14.29%,#A77C31_85.71%)] shadow-[0px_10px_34px_0px_#D5AC6147] ${className}`}
      >
        <span className="inline-flex items-center justify-center gap-3 lg:gap-2 lg:whitespace-nowrap">
          PARTICIPAR GRATUITAMENTE
          <ArrowUpRight size={18} className="shrink-0 lg:w-[clamp(12px,0.9375vw,18px)] lg:h-[clamp(12px,0.9375vw,18px)]" />
        </span>
      </button>
    );
  };

  return (
    <section
      id="elton-section"
      className="relative flex flex-col w-full overflow-hidden z-0 bg-[#080808] bg-top bg-no-repeat bg-[length:100%_auto] lg:bg-[length:100%_100%] [--bio-unit:0.2083333333vw] lg:[--bio-unit:0.0520833333vw] min-h-[calc(var(--bio-unit)*2641)] lg:min-h-[calc(var(--bio-unit)*1809)] bg-[url('/v10/bg_segunda_dobra_mobile.png')] lg:bg-[url('/v10/bg_segunda_dobra_desktop.png')]"
    >
      <div className="w-full min-h-[calc(var(--bio-unit)*1075)] lg:min-h-[calc(var(--bio-unit)*780)] pt-[calc(var(--bio-unit)*74)] lg:pt-[calc(var(--bio-unit)*145)]">

        <div className="w-[79.166667%] mx-auto lg:mx-0 lg:ml-[51.7%] lg:w-[calc(var(--bio-unit)*460)]">

          <h2 className="w-full max-w-[348.33px] lg:max-w-[calc(var(--bio-unit)*332)] font-teramo font-bold text-[clamp(24px,6.6667vw,32px)] lg:text-[clamp(20px,1.5625vw,30px)] leading-[120%] tracking-[-0.01em] text-white">
            2026 não foi um ano fácil.{" "}
            <span className="text-[#D5AC61]">
              Mas que bom que você não desistiu.
            </span>
          </h2>

          <div className="w-[72px] h-[3px] bg-[#D5AC61] mt-5 mb-5 lg:mt-6 lg:mb-6" />

          <div className="flex flex-col gap-4 [font-family:'TikTok_Sans',sans-serif] font-normal text-[clamp(14px,3.54167vw,17px)] lg:text-[clamp(14px,1.041667vw,20px)] leading-[150%] text-[#CFCFCF]">

            <p>
              Chega de dar o seu máximo e só ficar se perguntando o que faltou. Pare de cometer o erro de sempre se perguntar o que falta para você ter o resultado que o seu esforço realmente merece.
            </p>

            <p>
              Faça parte do <strong className="font-semibold text-white">2027 Blindado</strong> ou continue se questionando e justificando o seu &quot;quase sucesso&quot;.
            </p>

          </div>

          <div className="w-full mt-5 lg:mt-8">
            <ButtonParticipate />
          </div>

        </div>

      </div>

      <div className="relative w-full">

        <div className="w-[79.166667%] mx-auto lg:mx-0 lg:ml-[19.1%] lg:w-[calc(var(--bio-unit)*533)] lg:pt-[calc(var(--bio-unit)*105)]">

          <div className="min-h-[calc(var(--bio-unit)*780)] pt-[calc(var(--bio-unit)*102)] lg:min-h-0 lg:pt-0 lg:mb-8">

            <h2 className="w-full lg:max-w-[calc(var(--bio-unit)*347.4)] font-teramo font-bold text-[clamp(22px,5.625vw,27px)] lg:text-[clamp(20px,1.5625vw,30px)] leading-[120%] tracking-[-0.01em] text-white">
              Quem vai ser o seu{" "}
              <span className="text-[#D5AC61]">mentor</span>{" "}
              nessa jornada?
            </h2>

          </div>

          <div className="w-full">

            <h3 className="font-teramo font-bold text-[clamp(21px,5vw,24px)] lg:text-[24px] leading-[110%] text-white">
              Elton Euler
            </h3>

            <p className="mt-2 [font-family:'TikTok_Sans',sans-serif] font-medium text-[clamp(14px,3.333vw,16px)] lg:text-[clamp(13px,0.9375vw,18px)] leading-[140%] text-[#D5AC61]">
              Líder e Idealizador da Aliança Divergente
            </p>

            <div className="flex flex-col gap-4 mt-6 lg:mt-8 [font-family:'TikTok_Sans',sans-serif] font-normal text-[clamp(14px,3.333vw,16px)] lg:text-[clamp(14px,0.9375vw,18px)] leading-[150%] text-[#CFCFCF]">

              <p>
                Elton Euler é um dos maiores exemplos de superação e transformação da atualidade. Antes de se tornar multimilionário e referência no desenvolvimento humano, quebrou 17 vezes e chegou a acreditar que sua vida não tinha mais solução.
              </p>

              <p>
                Decidido a mudar sua história, Elton descobriu o que realmente bloqueava seus resultados e, em menos de 3 anos, saiu das dívidas e construiu uma vida de prosperidade.
              </p>

              <p>
                Hoje, já ajudou mais de 160 mil pessoas em 60 países a destravarem suas vidas financeiras, suas carreiras e suas relações emocionais com técnicas práticas e poderosas.
              </p>

              <p>
                Agora, ele vai te mostrar o que está faltando para você desbloquear sua Permissão e elevar sua vida a um novo patamar.
              </p>

            </div>

            <h3 className="mt-6 lg:mt-8 font-teramo font-bold text-[clamp(18px,4.375vw,21px)] lg:text-[24px] leading-[120%] text-white">
              Você está pronto para descobrir?
            </h3>

            <div className="w-full mt-5 lg:mt-6 pb-12">
              <ButtonParticipate />
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}