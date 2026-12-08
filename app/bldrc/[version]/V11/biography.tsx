"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

export default function Biography() {
  const ButtonParticipate = ({ className = "" }: { className?: string }) => {
    return (
      <button
        type="button"
        onClick={() => document.getElementById("hero")?.scrollIntoView({ behavior: "smooth", block: "start" })}
        className={`w-full min-h-[calc(var(--bio-unit)*56)] lg:min-h-[calc(var(--bio-unit)*64)] rounded-[11px] text-[#121212] font-teramo font-bold text-[calc(var(--bio-unit)*16)] lg:text-[calc(var(--bio-unit)*18)] py-3 px-2 transition-all hover:brightness-110 bg-[linear-gradient(135deg,#D5AC61_14.29%,#A77C31_85.71%)] shadow-[0px_10px_34px_0px_#D5AC6147] ${className}`}
      >
        <span className="inline-flex items-center justify-center gap-[calc(var(--bio-unit)*12)] whitespace-nowrap">
          PARTICIPAR GRATUITAMENTE
          <ArrowUpRight size={18} className="shrink-0 w-[calc(var(--bio-unit)*18)] h-[calc(var(--bio-unit)*18)]" />
        </span>
      </button>
    );
  };

  return (
    <section
      id="elton-section"
      className="relative flex flex-col w-full overflow-hidden z-0 bg-[#080808] bg-top bg-no-repeat bg-[length:100%_auto] lg:bg-[length:100%_100%] [--bio-unit:0.2083333333vw] lg:[--bio-unit:0.0520833333vw] min-h-[calc(var(--bio-unit)*2161)] lg:min-h-[calc(var(--bio-unit)*1784)] bg-[url('/v11/bg_segunda_dobra_mobile.png')] lg:bg-[url('/v11/bg_segunda_dobra_desktop.png')]"
    >
      <div className="w-full flex flex-col items-center min-h-[calc(var(--bio-unit)*810)] lg:min-h-[calc(var(--bio-unit)*910)] pt-[calc(var(--bio-unit)*75)] lg:pt-[calc(var(--bio-unit)*145)]">

        <div className="flex flex-col items-center text-center w-[calc(var(--bio-unit)*328)] lg:w-[calc(var(--bio-unit)*486.64)]">

          <h2 className="w-full lg:max-w-[calc(var(--bio-unit)*367.48)] font-teramo font-bold text-[calc(var(--bio-unit)*30)] lg:text-[calc(var(--bio-unit)*40)] leading-[108%] lg:leading-[104%] tracking-[-0.01em] text-white">
            <span className="text-[#D5AC61]">2027</span>{" "}
            será um ano
            <br />
            para poucos.
          </h2>

          <p className="w-full lg:max-w-[calc(var(--bio-unit)*450.15)] mt-[calc(var(--bio-unit)*24)] lg:mt-[calc(var(--bio-unit)*28)] font-teramo font-medium text-[calc(var(--bio-unit)*19)] lg:text-[calc(var(--bio-unit)*20)] leading-[124%] text-white">
            Principalmente para aqueles
            <br className="lg:hidden" />{" "}
            que entenderem
            <br className="hidden lg:block" />{" "}
            o que faltou
            <br className="lg:hidden" />{" "}
            para ir mais longe em 2026.
          </p>

          <div className="w-[calc(var(--bio-unit)*72)] h-[calc(var(--bio-unit)*3)] bg-[#D5AC61] mt-[calc(var(--bio-unit)*20)] mb-[calc(var(--bio-unit)*24)] lg:mt-[calc(var(--bio-unit)*24)] lg:mb-[calc(var(--bio-unit)*28)]" />

          <div className="w-full flex flex-col items-center gap-[calc(var(--bio-unit)*18)] lg:gap-[calc(var(--bio-unit)*16)] [font-family:'TikTok_Sans',sans-serif] font-normal text-[calc(var(--bio-unit)*15)] lg:text-[calc(var(--bio-unit)*16)] leading-[140%] lg:leading-[120%] tracking-normal text-[#BDBDBD]">

            <p className="w-full lg:max-w-[calc(var(--bio-unit)*486.64)]">
              Chega de dar o seu máximo e só ficar se
              <br className="lg:hidden" />{" "}
              perguntando o que
              <br className="hidden lg:block" />{" "}
              faltou. Se capacidade e
              <br className="lg:hidden" />{" "}
              disposição fossem suficientes, talvez
              <br className="hidden lg:block" />{" "}
              você já
              <br className="lg:hidden" />{" "}
              estivesse vivendo a vida que tanto deseja.
            </p>

            <p className="w-full lg:max-w-[calc(var(--bio-unit)*458.01)]">
              Existe um terceiro elemento que você precisa
              <br className="lg:hidden" />{" "}
              desbloquear
              <br className="hidden lg:block" />{" "}
              antes de começar um novo ano:
              <br className="lg:hidden" />{" "}
              <strong className="font-semibold text-[#D5AC61]">
                a sua Permissão.
              </strong>
            </p>

            <p className="w-full lg:max-w-[calc(var(--bio-unit)*436.85)]">
              Faça parte do{" "}
              <strong className="font-semibold text-white">2027 Blindado</strong>{" "}
              ou continue
              <br className="lg:hidden" />{" "}
              se questionando
              <br className="hidden lg:block" />{" "}
              e justificando
              <br className="lg:hidden" />{" "}
              o seu &quot;quase sucesso&quot;.
            </p>

          </div>

          <div className="w-full lg:w-[calc(var(--bio-unit)*420)] mt-[calc(var(--bio-unit)*24)] lg:mt-[calc(var(--bio-unit)*30)]">
            <ButtonParticipate />
          </div>

        </div>

      </div>

      <div className="relative w-full">

        <div className="w-[79.166667%] mx-auto lg:mx-0 lg:ml-[19.1%] lg:w-[calc(var(--bio-unit)*533)]">

          <div className="min-h-[calc(var(--bio-unit)*605)] lg:min-h-0 lg:mb-[calc(var(--bio-unit)*36)]">

            <h2 className="w-full font-teramo font-bold text-[calc(var(--bio-unit)*27)] lg:text-[calc(var(--bio-unit)*34)] leading-[110%] tracking-[-0.01em] text-white">
              Quem vai ser o seu
              <br />
              <span className="text-[#D5AC61]">mentor</span>{" "}
              nessa jornada?
            </h2>

          </div>

          <div className="w-full">

            <h3 className="font-teramo font-bold text-[calc(var(--bio-unit)*24)] lg:text-[calc(var(--bio-unit)*26)] leading-[110%] text-white">
              Elton Euler
            </h3>

            <p className="mt-[calc(var(--bio-unit)*8)] [font-family:'TikTok_Sans',sans-serif] font-medium text-[calc(var(--bio-unit)*16)] lg:text-[calc(var(--bio-unit)*18)] leading-[140%] text-[#D5AC61]">
              Líder e Idealizador da Aliança Divergente
            </p>

            <div className="flex flex-col gap-[calc(var(--bio-unit)*16)] mt-[calc(var(--bio-unit)*26)] lg:mt-[calc(var(--bio-unit)*32)] [font-family:'TikTok_Sans',sans-serif] font-normal text-[calc(var(--bio-unit)*16)] lg:text-[calc(var(--bio-unit)*18)] leading-[140%] text-[#BDBDBD]">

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

            <h3 className="mt-[calc(var(--bio-unit)*26)] lg:mt-[calc(var(--bio-unit)*30)] font-teramo font-bold text-[calc(var(--bio-unit)*21)] lg:text-[calc(var(--bio-unit)*26)] leading-[120%] text-white">
              Você está pronto para descobrir?
            </h3>

            <div className="w-full mt-[calc(var(--bio-unit)*22)] lg:mt-[calc(var(--bio-unit)*24)] pb-[calc(var(--bio-unit)*48)]">
              <ButtonParticipate />
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}