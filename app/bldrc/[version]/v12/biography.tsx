"use client";

import React from "react";

const lessons = [
  {
    date: "AULA 01 | 11 DE JANEIRO",
    desktopTitle: <>DESATIVANDO AS<br />ARMADILHAS</>,
    mobileTitle: <>DESATIVANDO AS<br />ARMADILHAS</>,
    mobilePosition: "top-[calc(var(--bio-unit)*-40)] h-[calc(var(--bio-unit)*254)]",
    description: "Descubra quais são as três Armadilhas Emocionais, identifique como elas interferiram nos seus resultados em 2026 e aprenda a desativá-las para não comprometer mais um ano da sua vida.",
  },
  {
    date: "AULA 02 | 12 DE JANEIRO",
    desktopTitle: <>CRIANDO O<br />PLANO PERFEITO</>,
    mobileTitle: <>CRIANDO O PLANO<br />PERFEITO</>,
    mobilePosition: "top-[calc(var(--bio-unit)*-46)] h-[calc(var(--bio-unit)*254)]",
    description: "Aprenda a construir um plano para 2027 que considere não apenas os resultados que você deseja alcançar, mas também as decisões que precisa tomar para realizá-los.",
  },
  {
    date: "AULA 03 | 13 DE JANEIRO",
    desktopTitle: <>ATIVANDO A<br />PROTEÇÃO INFALÍVEL</>,
    mobileTitle: <>ATIVANDO A<br />PROTEÇÃO<br />INFALÍVEL</>,
    mobilePosition: "top-[calc(var(--bio-unit)*-53)] h-[calc(var(--bio-unit)*302)]",
    description: "Descubra como blindar os seus planos diante dos imprevistos, dos momentos difíceis e da resistência ou falta de apoio das pessoas ao seu redor.",
    additional: "Uma experiência 100% online, prática e gratuita.",
  },
];

export default function Biography() {
  return (
    <section
      id="elton-section"
      className="relative flex flex-col items-center w-full overflow-hidden isolate z-10 mt-0 md:-mt-[14px] [--bio-unit:0.2083333333vw] md:[--bio-unit:0.0520833333vw] min-h-[calc(var(--bio-unit)*1977)] md:min-h-[calc(var(--bio-unit)*1392)]"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 pointer-events-none bg-[#1D1714] bg-top bg-no-repeat bg-[length:100%_100%] bg-[url('/v12/bg_segunda_dobra_mobile.png')] md:bg-[url('/v12/bg_segunda_dobra_desktop.png')] md:[mask-image:linear-gradient(to_bottom,transparent_0px,black_10px)]"
      />

      <div className="flex flex-col items-center w-full pt-[calc(var(--bio-unit)*88)] md:pt-[calc(var(--bio-unit)*118)]">

        <h2 className="w-[calc(var(--bio-unit)*304)] md:w-[calc(var(--bio-unit)*644)] font-teramo font-bold text-[calc(var(--bio-unit)*30)] md:text-[calc(var(--bio-unit)*40)] leading-[117%] tracking-normal text-center text-white">

          <span className="block md:hidden">
            3 dias para Blindar<br />
            os próximos{" "}
            <span className="underline decoration-[#00AAFF] decoration-[calc(var(--bio-unit)*3)] underline-offset-[calc(var(--bio-unit)*2)]">365</span><br />
            <span className="underline decoration-[#00AAFF] decoration-[calc(var(--bio-unit)*3)] underline-offset-[calc(var(--bio-unit)*2)]">dias</span>{" "}
            da sua vida.
          </span>

          <span className="hidden md:block">
            3 dias para Blindar os próximos<br />
            365 dias da sua vida.
          </span>

        </h2>

        <p className="w-[calc(var(--bio-unit)*288)] md:w-[calc(var(--bio-unit)*472)] mt-[calc(var(--bio-unit)*18)] md:mt-[calc(var(--bio-unit)*20)] [font-family:'Helvetica_Neue',Helvetica,Arial,sans-serif] font-normal text-[calc(var(--bio-unit)*18)] leading-[137%] tracking-normal text-center text-white">

          <span className="block md:hidden">
            Confira o que você vai aprender<br />
            durante o 2027 Blindado:
          </span>

          <span className="hidden md:block whitespace-nowrap">
            Confira o que você vai aprender durante o 2027 Blindado:
          </span>

        </p>

      </div>

      <div className="absolute top-[calc(var(--bio-unit)*318)] md:top-[calc(var(--bio-unit)*306)] left-1/2 -translate-x-1/2 w-[calc(var(--bio-unit)*308)] md:w-[calc(var(--bio-unit)*648)] flex flex-col gap-[calc(var(--bio-unit)*12)]">

        {lessons.map((lesson, index) => (
          <article
            key={lesson.date}
            className={`relative flex flex-col md:flex-row w-full ${index === 2 ? "h-[calc(var(--bio-unit)*556)]" : "h-[calc(var(--bio-unit)*508)]"} md:h-[calc(var(--bio-unit)*244)]`}
          >

            <div className="shrink-0 w-full h-[calc(var(--bio-unit)*254)] md:w-[calc(var(--bio-unit)*188)] md:h-full" />

            <div className={`relative md:static flex flex-col items-start justify-center md:justify-start w-full md:flex-1 min-w-0 px-[calc(var(--bio-unit)*16)] md:px-[calc(var(--bio-unit)*36)] ${lesson.mobilePosition} md:h-auto ${index === 1 ? "md:pt-[calc(var(--bio-unit)*34)]" : "md:pt-[calc(var(--bio-unit)*22)]"}`}>

              <div className="inline-flex items-center justify-center gap-[calc(var(--bio-unit)*5)] min-h-[calc(var(--bio-unit)*22)] rounded-full border-[0.5px] border-[#51403B] px-[calc(var(--bio-unit)*9)] py-[calc(var(--bio-unit)*3)]">

                <span className="shrink-0 w-[calc(var(--bio-unit)*8)] h-[calc(var(--bio-unit)*8)] rounded-full bg-[#FF4545] shadow-[0_0_5px_#FF454580]" />

                <span className="[font-family:'Helvetica_Neue',Helvetica,Arial,sans-serif] font-normal text-[calc(var(--bio-unit)*7.11)] leading-[137%] tracking-normal text-center text-[#51403B] whitespace-nowrap">
                  {lesson.date}
                </span>

              </div>

              <h3 className="w-full mt-[calc(var(--bio-unit)*10)] font-teramo font-bold text-[calc(var(--bio-unit)*24)] leading-[117%] tracking-normal text-[#1D1714]">

                <span className="block md:hidden">{lesson.mobileTitle}</span>

                <span className="hidden md:block">{lesson.desktopTitle}</span>

              </h3>

              <div className="w-full mt-[calc(var(--bio-unit)*8)] [font-family:'Helvetica_Neue',Helvetica,Arial,sans-serif] font-normal text-[calc(var(--bio-unit)*14)] leading-[137%] tracking-normal text-[#1D1714]">

                <p>{lesson.description}</p>

                {lesson.additional && (
                  <p className="mt-[calc(var(--bio-unit)*3)] md:mt-[calc(var(--bio-unit)*6)] font-bold">
                    {lesson.additional}
                  </p>
                )}

              </div>

            </div>

          </article>
        ))}

      </div>

    </section>
  );
}