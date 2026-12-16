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
      className="relative flex flex-col items-center justify-start overflow-hidden z-0 w-full bg-[#080808] bg-top bg-no-repeat bg-[length:100%_100%] bg-[url('/v13/bg_segunda_dobra_mobile.png')] md:bg-[url('/v13/bg_primeira_dobra_desktop.png')] [--hero-unit:0.2083333333vw] md:[--hero-unit:min(0.0520833333vw,1px)] min-h-[calc(var(--hero-unit)*689)] md:min-h-[calc(var(--hero-unit)*687)] pt-[calc(var(--hero-unit)*158)] md:pt-[calc(var(--hero-unit)*76)] pb-[calc(var(--hero-unit)*24)]"
    >
      <div className="relative mx-auto w-full max-w-[1920px] flex justify-start">
        <div className="w-[79.791667%] ml-[13.541667%] md:w-[19.947917%] md:max-w-[383px] md:ml-[22.395833%] min-w-0">

          <div className="flex justify-start items-center">
            <Image
              src="/images/bldrc/logo_blindado_2027.png"
              alt="Logotipo 2027 Blindado"
              width={253}
              height={116}
              sizes="(max-width: 767px) 27vw, 130px"
              priority
              className="object-contain select-none pointer-events-none w-[calc(var(--hero-unit)*130)] h-auto"
            />
          </div>

          <div className="w-full max-w-[calc(var(--hero-unit)*383)] mt-[calc(var(--hero-unit)*24)]">

            <h1 className="w-full font-teramo font-bold text-[calc(var(--hero-unit)*37.25)] leading-[117%] tracking-normal text-left text-white">
              Para começar 2027<br />
              do jeito certo, é<br />
              preciso se blindar.
            </h1>

          </div>

          <div className="w-full max-w-[calc(var(--hero-unit)*343)] mt-[calc(var(--hero-unit)*10)]">

            <p className="[font-family:'Helvetica_Neue',Helvetica,Arial,sans-serif] font-normal text-[calc(var(--hero-unit)*18)] leading-[137%] tracking-normal text-left text-white">
              Faça gratuitamente o Diagnóstico de<br />
              Dependência Emocional e descubra como<br />
              blindar o seu próximo ano de tudo aquilo<br />
              que te impediu de ir mais longe em 2026.
            </p>

          </div>

          <div className="w-full max-w-[calc(var(--hero-unit)*335)] mt-[calc(var(--hero-unit)*24)]">

            <LeadCaptureForm
              formName={formName}
              onSubmit={onSubmit}
              submitError={submitError}
              submitLabel="QUERO ME INSCREVER"
              emailInputClassName="w-full h-[clamp(40px,9.166667vw,44px)] md:h-[clamp(34px,2.291667vw,44px)] px-4 py-2 bg-[#254453] text-white placeholder:text-[#A9AFB9] [font-family:'Helvetica_Neue',Helvetica,Arial,sans-serif] font-normal text-[12px] md:text-[clamp(10px,0.625vw,12px)] leading-[120%] border-[0.5px] border-[#00AAFF] rounded-[4px]"
              ddiSelectClassName="h-[clamp(40px,9.166667vw,44px)] md:h-[clamp(34px,2.291667vw,44px)] py-2 !pl-10 pr-2 bg-[#254453] text-white [font-family:'Helvetica_Neue',Helvetica,Arial,sans-serif] font-normal text-[12px] md:text-[clamp(10px,0.625vw,12px)] leading-[120%] border-[0.5px] border-[#00AAFF] !border-r-0 !rounded-tl-[4px] !rounded-bl-[4px] !rounded-tr-none !rounded-br-none focus:ring-0 focus:outline-none"
              phoneInputClassName="w-full !h-[clamp(40px,9.166667vw,44px)] md:!h-[clamp(34px,2.291667vw,44px)] flex-1 min-w-0 px-3 py-2 bg-[#254453] text-white placeholder:text-[#A9AFB9] [font-family:'Helvetica_Neue',Helvetica,Arial,sans-serif] font-normal text-[12px] md:text-[clamp(10px,0.625vw,12px)] leading-[120%] border-[0.5px] border-[#00AAFF] !border-l-0 !rounded-tl-none !rounded-bl-none !rounded-tr-[4px] !rounded-br-[4px] focus:outline-none"
              buttonClassName="w-full min-h-[clamp(46px,11.666667vw,56px)] md:min-h-[clamp(40px,2.916667vw,56px)] mt-0 rounded-[4px] bg-[#00AAFF] text-white [font-family:'Helvetica_Neue',Helvetica,Arial,sans-serif] font-bold py-3 px-3 text-[clamp(11px,2.916667vw,14px)] md:text-[clamp(10px,0.729167vw,14px)] leading-[120%] transition-all hover:brightness-110 shadow-[0px_0.47px_1.58px_0px_#00AAFF21,0px_1.13px_3.79px_0px_#00AAFF2F,0px_2.13px_7.14px_0px_#00AAFF3B,0px_3.8px_12.73px_0px_#00AAFF46,0px_7.1px_23.81px_0px_#00AAFF54,0px_17px_57px_0px_#00AAFF75]"
            />

          </div>

        </div>
      </div>
    </section>
  );
}