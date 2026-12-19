"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import {
  LeadCaptureForm,
  LeadCaptureWithNameSubmitData,
} from "./lead-capture-form";

interface ContainerProps {
  titleRedLine: React.ReactNode | null;
  redLine: React.ReactNode | null;
  formName: string;
  onSubmit: (data: LeadCaptureWithNameSubmitData) => void | Promise<void>;
  submitError?: string | null;
}

export default function HeroSection({
  titleRedLine,
  redLine,
  formName,
  onSubmit,
  submitError,
}: ContainerProps) {
  return (
    <section
      id="hero"
      className="flex flex-col items-center md:px-8 px-4 md:py-8 pb-4 justify-start overflow-hidden z-0 bg-[#012224] bg-top md:bg-top bg-cover bg-no-repeat w-full md:h-[842px] font-darker-grotesque bg-[url('/images/bldrc/v2/bg-blindado-mobile.webp')] md:bg-[url('/images/bldrc/v2/bg-blindado.webp')]"
    >
      <div className="mx-auto sm:px-4 2md:pt-6 pt-2 relative lg:w-[1080px] w-full flex justify-center md:justify-start">
        <div className="w-full 2md:max-w-[528px] max-w-[440px] min-w-0">

          <div className="flex md:justify-start justify-center items-center font-bold text-[#CCCCCC] gap-16 md:mt-0 mt-72">
            <Image
              src="/images/bldrc/logo_blindado_2027.png"
              alt="Logotipo 2027 Blindado"
              width={208}
              height={112}
              priority
              className="object-contain select-none max-w-[208px] pointer-events-none"
              style={{
                maxWidth: "100%",
                height: "auto",
              }}
            />
          </div>

          <div>
            <p className="md:text-left text-center text-[#FDC104] text-base uppercase font-bold">
              Dias 11, 12 e 13 de Janeiro de 2027
            </p>

            <span className="text-[#FDC104] text-xl font-darker-grotesque uppercase">
              Workshop prático, online e gratuito
            </span>
          </div>

          <div className="md:mt-6 mt-3 mb-2 font-bebas-neue text-left">
            <div className="2md:text-[40px] text-2xl leading-none text-left text-[#f4f0e1] font-spectral font-extrabold">
              {titleRedLine}
            </div>
          </div>

          {redLine != null && (
            <div className="md:mb-8 mb-5 mt-4 text-[#D3CAC0] 2md:text-2xl text-base font-extralight font-spectral">
              {redLine}
            </div>
          )}

          <div className={`max-w-lg ${redLine == null ? "mt-4" : ""}`}>

            <p
              className={`font-mulish text-white mb-3 ${
                redLine == null
                  ? "text-[16px] md:text-[20px] 2md:text-[23px] font-normal"
                  : "text-[14px] md:text-[18px] font-bold"
              }`}
            >
              Preencha os espaços abaixo e inscreva-se:
            </p>

            <LeadCaptureForm
              formName={formName}
              onSubmit={onSubmit}
              submitError={submitError}
              submitLabel={
                <span className="inline-flex items-center gap-2">
                  QUERO ME INSCREVER
                  <ArrowUpRight size={18} />
                </span>
              }
              nameInputClassName="w-full h-[48px] md:h-[58px] px-4 py-3 bg-[#d2cabf] text-[#202a21] placeholder:text-[#202a21] font-mulish border-0 rounded-none"
              emailInputClassName="w-full h-[48px] md:h-[58px] px-4 py-3 bg-[#d2cabf] text-[#202a21] placeholder:text-[#202a21] font-mulish border-0 rounded-none"
              ddiSelectClassName="h-[48px] md:h-[58px] py-3 sm:pl-10 pl-0 sm:pr-2 pr-1 bg-[#d2cabf] text-[#202a21] focus:ring-0 focus:outline-none font-mulish"
              phoneInputClassName="w-full !h-[48px] md:!h-[58px] flex-1 sm:px-4 px-1 py-3 bg-[#d2cabf] text-[#202a21] focus:outline-none placeholder:text-[#202a21] font-mulish border-0 rounded-none"
              buttonClassName="w-full max-w-[486px] md:mt-9 mt-6 rounded-xl text-[#FFF] font-bold font-battambang md:py-5 py-2 px-6 text-lg tracking-wide transition-all hover:brightness-110 bg-[linear-gradient(180deg,#FDC104_0%,#D2A106_100%)] shadow-[0px_4px_40px_0px_#D2A106]"
            />
          </div>

        </div>
      </div>
    </section>
  );
}