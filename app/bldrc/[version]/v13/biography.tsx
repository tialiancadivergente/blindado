"use client";

import React from "react";

export default function Biography() {
  return (
    <section
      id="elton-section"
      className="relative flex flex-col items-center w-full overflow-hidden z-0 bg-[#080808] bg-top bg-no-repeat bg-[length:100%_100%] [--bio-unit:0.2083333333vw] md:[--bio-unit:0.0520833333vw] min-h-[calc(var(--bio-unit)*905)] md:min-h-[calc(var(--bio-unit)*859)] bg-[url('/v13/segunda_dobra_mobile.png')] md:bg-[url('/v13/segunda_dobra_desktop.png')]"
    >
      <div className="relative flex flex-col items-center w-full pt-[calc(var(--bio-unit)*114)] md:pt-[calc(var(--bio-unit)*145)]">

        <div className="flex flex-col items-center text-center w-[calc(var(--bio-unit)*344)] md:w-[calc(var(--bio-unit)*538)]">

          <h2 className="w-[calc(var(--bio-unit)*332)] md:w-[calc(var(--bio-unit)*538)] font-teramo font-bold text-[calc(var(--bio-unit)*37)] md:text-[calc(var(--bio-unit)*35)] leading-[100%] tracking-[0.015em] uppercase text-center text-white">

            <span className="flex flex-col items-center gap-[calc(var(--bio-unit)*10)] md:hidden">
              <span>Não basta</span>
              <span>planejar 2027,</span>
              <span>é preciso</span>
              <span>blindar 2027.</span>
            </span>

            <span className="hidden md:flex flex-col items-center gap-[calc(var(--bio-unit)*9)]">
              <span>Não basta planejar 2027,</span>
              <span>é preciso blindar 2027.</span>
            </span>

          </h2>

          <div className="flex flex-col items-center w-[calc(var(--bio-unit)*344)] md:w-[calc(var(--bio-unit)*531)] mt-[calc(var(--bio-unit)*40)] md:mt-[calc(var(--bio-unit)*38)] gap-[calc(var(--bio-unit)*20)] md:gap-[calc(var(--bio-unit)*20)] [font-family:'Helvetica_Neue',Helvetica,Arial,sans-serif] font-normal text-[calc(var(--bio-unit)*18)] leading-[129%] tracking-normal text-center text-white">

            <p className="w-full">

              <span className="block md:hidden">
                Você pode começar o ano com grandes<br />
                planos, muita disposição e a certeza de<br />
                que dessa vez será diferente. Mas como<br />
                pretende lidar com os imprevistos, os<br />
                momentos difíceis e a falta de apoio das<br />
                pessoas que são importantes para você?
              </span>

              <span className="hidden md:block">
                Você pode começar o ano com grandes planos, muita disposição<br />
                e a certeza de que dessa vez será diferente. Mas como pretende<br />
                lidar com os imprevistos, os momentos difíceis e a falta de apoio<br />
                das pessoas que são importantes para você?
              </span>

            </p>

            <p className="w-full">

              <span className="block md:hidden">
                Essas são as três Armadilhas Emocionais<br />
                que podem comprometer os seus planos,<br />
                por melhores que eles sejam.
              </span>

              <span className="hidden md:block">
                Essas são as três Armadilhas Emocionais que podem<br />
                comprometer os seus planos, por melhores que eles sejam.
              </span>

            </p>

            <p className="w-full">

              <span className="block md:hidden">
                Faça parte do{" "}
                <strong className="font-bold">2027 Blindado</strong>{" "}
                e descubra<br />
                como proteger os seus planos antes<br />
                mesmo de colocá-los em prática.
              </span>

              <span className="hidden md:block">
                Faça parte do{" "}
                <strong className="font-bold">2027 Blindado</strong>{" "}
                e descubra como proteger os seus<br />
                planos antes mesmo de colocá-los em prática.
              </span>

            </p>

          </div>

          <div className="w-[calc(var(--bio-unit)*335)] mt-[calc(var(--bio-unit)*40)] md:mt-[calc(var(--bio-unit)*40)]">

            <button
              type="button"
              onClick={() => document.getElementById("hero")?.scrollIntoView({ behavior: "smooth", block: "start" })}
              className="flex items-center justify-center w-full min-h-[calc(var(--bio-unit)*56)] rounded-[calc(var(--bio-unit)*4)] bg-[#00AAFF] text-white [font-family:'Helvetica_Neue',Helvetica,Arial,sans-serif] font-bold text-[calc(var(--bio-unit)*14)] leading-[120%] tracking-normal text-center whitespace-nowrap px-[calc(var(--bio-unit)*12)] py-[calc(var(--bio-unit)*16)] transition-all duration-300 hover:brightness-110 cursor-pointer shadow-[0px_0.47px_1.58px_0px_#00AAFF21,0px_1.13px_3.79px_0px_#00AAFF2F,0px_2.13px_7.14px_0px_#00AAFF3B,0px_3.8px_12.73px_0px_#00AAFF46,0px_7.1px_23.81px_0px_#00AAFF54,0px_17px_57px_0px_#00AAFF75]"
            >
              PARTICIPAR GRATUITAMENTE
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}