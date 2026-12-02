"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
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
  titleRedLine,
  redLine,
  formName,
  onSubmit,
  submitError,
}: ContainerProps) {
  return (
    <div>
      <section
        id="hero"
        className="flex flex-col items-center md:px-8 md:py-8 pb-4 justify-start overflow-hidden z-0 bg-[#012224] bg-top md:bg-top bg-cover bg-no-repeat w-full md:h-full md:min-h-screen h-[1208px] font-battambang bg-[url('/images/bldrc/bg-blindado-mobile.webp')] md:bg-[url('/images/bldrc/bg-blindado.webp')]"
      >
        <div
          className={`lg:container mx-auto md:px-4 pb-10 relative lg:w-[1080px] w-full`}
        >
          <div className="w-full">
            <div
              className={`md:mb-8 mb-4 flex md:justify-start justify-center items-center font-bold text-[#CCCCCC] gap-16 h-[162px] md:h-auto md:bg-none bg-[url('/images/bldrc/hd-blindado-mobile.webp')] bg-cover bg-center bg-no-repeat`}
            >
              <Image
                src="/images/bldrc/logo_blindado_2027.png"
                alt="Logotipo Resgate dos otimistas"
                width={134}
                height={72}
                priority
                className="object-contain select-none max-w-[134px] pointer-events-none"
                style={{
                  maxWidth: "100%",
                  height: "auto",
                }}
              />

              <span className="hidden md:block">
                Dias 11, 12 e 13 de Janeiro de 2027
              </span>
            </div>

            <p className="md:hidden text-center text-[#CCCCCC] text-base font-bold mb-2 py-2">
              Dias 11, 12 e 13 de Janeiro de 2027
            </p>

            <div className="md:mt-20 md:text-left text-center">
              <div
                className={`text-2xl lg:text-5xl md:max-w-2xl w-full px-4 md:px-0 leading-none text-[#f4f0e1]`}
              >
                {titleRedLine || 1111}
              </div>
            </div>

            <div className="mb-4 sm:mb-8 sm:mt-6 mt-2 flex items-center justify-center md:justify-start md:text-left text-center md:max-w-[486px] max-w-full px-4 md:px-0">
              {redLine ? (
                <div className="w-full">{redLine}</div>
              ) : (
                <div className="w-full">00000</div>
              )}
            </div>

            <div className="space-y-4 md:max-w-[486px] max-w-[420px] mx-auto md:mx-0 px-4 md:px-0">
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
                emailInputClassName="w-full h-[48px] px-4 py-3 bg-[#d2cabf] text-[#202a21] placeholder:text-[#202a21] font-mulish border-0 rounded-none"
                ddiSelectClassName="h-[48px] py-3 sm:pl-10 pl-0 sm:pr-2 pr-1 bg-[#d2cabf] text-[#202a21] focus:ring-0 focus:outline-none font-mulish"
                phoneInputClassName="w-full !h-[48px] flex-1 sm:px-4 px-1 py-3 bg-[#d2cabf] text-[#202a21] focus:outline-none placeholder:text-[#202a21] font-mulish border-0 rounded-none"
                buttonClassName="w-full bg-[#C0964B] text-[#FFF] font-bold font-battambang md:py-5 py-2 px-6 text-lg tracking-wide transition-all hover:brightness-110"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}