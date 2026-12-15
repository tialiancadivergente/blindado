"use client";

import React from "react";
import Image from "next/image";
import {
  LeadCaptureForm,
  LeadCaptureSubmitData,
} from "./lead-capture-form";

interface ContainerProps {
  titleRedLine: React.ReactNode | null;
  redLine: React.ReactNode | null;
  formName: string;
  onSubmit: (data: LeadCaptureSubmitData) => void | Promise<void>;
  submitError?: string | null;
}

export default function HeroSection({
  formName,
  onSubmit,
  submitError,
}: ContainerProps) {
  return (
    <section
      id="hero"
      className="relative flex flex-col items-center justify-start overflow-hidden z-0 w-full bg-[#1D1714] bg-top bg-no-repeat bg-[length:100%_100%] bg-[url('/v12/bg_primeira_dobra_mobile.png')] md:bg-[url('/v12/bg_primeira_dobra_desktop.png')] [--hero-unit:0.208333333vw] md:[--hero-unit:min(0.052083333vw,1px)] min-h-[calc(var(--hero-unit)*828)] md:min-h-[calc(var(--hero-unit)*770)] pt-[calc(var(--hero-unit)*35)] md:pt-[calc(var(--hero-unit)*77)] pb-6"
    >
      <div className="relative mx-auto w-full max-w-[1920px] flex justify-center md:justify-start">
        <div className="w-[73.75%] md:w-[24.427083%] md:max-w-[469px] md:ml-[22.4%] min-w-0">

          <div className="flex justify-start items-center">
            <Image
              src="/images/bldrc/logo_blindado_2027.png"
              alt="Logotipo 2027 Blindado"
              width={253}
              height={116}
              sizes="120px"
              priority
              className="object-contain select-none pointer-events-none w-[calc(var(--hero-unit)*120)] h-auto"
            />
          </div>

          <div className="w-full mt-[calc(var(--hero-unit)*132)] md:mt-[calc(var(--hero-unit)*24)]">
            <h1 className="font-teramo font-bold text-[calc(var(--hero-unit)*30)] md:text-[calc(var(--hero-unit)*35)] leading-[117%] tracking-normal text-white">

              <span className="block md:hidden">
                <span className="text-[#45DCE5]">
                  Descubra se você está<br />
                  preso em uma das três<br />
                  Armadilhas<br />
                  Emocionais
                </span>{" "}que<br />
                travaram o seu 2026,<br />
                para não cometer os<br />
                mesmos erros em 2027.
              </span>

              <span className="hidden md:block">
                <span className="text-[#45DCE5]">
                  Descubra se você está<br />
                  preso em uma das três<br />
                  Armadilhas Emocionais
                </span><br />
                que travaram o seu 2026,<br />
                para não cometer os<br />
                mesmos erros em 2027.
              </span>

            </h1>
          </div>

          <div className="w-full md:max-w-[calc(var(--hero-unit)*452)] mt-[calc(var(--hero-unit)*8)]">
            <p className="[font-family:'Helvetica_Neue',Helvetica,Arial,sans-serif] font-normal text-[calc(var(--hero-unit)*18)] leading-[137%] tracking-normal text-white">

              <span className="block md:hidden">
                Diagnóstico gratuito liberado por Elton<br />
                Euler, criador da Teoria da Permissão, que<br />
                já desbloqueou a vida de mais de 160 mil<br />
                brasileiros.
              </span>

              <span className="hidden md:block">
                Diagnóstico gratuito liberado por Elton Euler, criador da<br />
                Teoria da Permissão, que já desbloqueou a vida de<br />
                mais de 160 mil brasileiros.
              </span>

            </p>
          </div>

          <div className="w-full md:max-w-[469px] mt-[calc(var(--hero-unit)*24)]">
            <LeadCaptureForm
              formName={formName}
              onSubmit={onSubmit}
              submitError={submitError}
              submitLabel="QUERO ME INSCREVER"
              emailInputClassName="w-full h-[44px] md:h-[clamp(40px,2.291667vw,44px)] px-4 py-3 bg-[#15110F33] text-[#A9AFB9] placeholder:text-[#A9AFB9] [font-family:'Helvetica_Neue',Helvetica,Arial,sans-serif] font-normal text-[12px] leading-[120%] border-[0.5px] border-[#51403B] rounded-[4px]"
              ddiSelectClassName="h-[44px] md:h-[clamp(40px,2.291667vw,44px)] py-3 !pl-10 pr-2 bg-[#15110F33] text-[#A9AFB9] [font-family:'Helvetica_Neue',Helvetica,Arial,sans-serif] font-normal text-[12px] leading-[120%] border-[0.5px] border-[#51403B] !border-r-0 !rounded-tl-[4px] !rounded-bl-[4px] !rounded-tr-none !rounded-br-none focus:ring-0 focus:outline-none"
              phoneInputClassName="w-full !h-[44px] md:!h-[clamp(40px,2.291667vw,44px)] flex-1 min-w-0 px-3 py-3 bg-[#15110F33] text-[#A9AFB9] placeholder:text-[#A9AFB9] [font-family:'Helvetica_Neue',Helvetica,Arial,sans-serif] font-normal text-[12px] leading-[120%] border-[0.5px] border-[#51403B] !border-l-0 !rounded-tl-none !rounded-bl-none !rounded-tr-[4px] !rounded-br-[4px] focus:outline-none"
              buttonClassName="w-full min-h-[56px] md:min-h-[clamp(44px,2.916667vw,56px)] mt-0 rounded-[4px] bg-[#00AAFF] text-white [font-family:'Helvetica_Neue',Helvetica,Arial,sans-serif] font-bold py-4 px-6 text-[14px] leading-[120%] transition-all hover:brightness-110 shadow-[0px_0.47px_1.58px_0px_#00AAFF21,0px_1.13px_3.79px_0px_#00AAFF2F,0px_2px_7px_0px_#00AAFF3B,0px_2px_12px_0px_#00AAFF46,0px_0px_18px_0px_#00AAFF40] md:shadow-[0px_0.47px_1.58px_0px_#00AAFF21,0px_1.13px_3.79px_0px_#00AAFF2F,0px_2.13px_7.14px_0px_#00AAFF3B,0px_3.8px_12.73px_0px_#00AAFF46,0px_7.1px_23.81px_0px_#00AAFF54,0px_17px_57px_0px_#00AAFF75]"
            />
          </div>

        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 z-10 w-full h-[24px] pointer-events-none bg-[linear-gradient(to_bottom,rgba(29,23,20,0)_0%,#1D1714_100%)] md:hidden"
      />

    </section>
  );
}