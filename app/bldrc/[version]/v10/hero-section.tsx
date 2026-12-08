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
    <section
      id="hero"
      className="flex flex-col items-center justify-start relative overflow-hidden z-0 w-full px-4 md:px-8 pt-[clamp(26px,calc(5.5vw+8px),36px)] md:pt-[96px] pb-8 bg-[#121212] bg-top bg-no-repeat bg-[length:100%_auto] md:bg-cover min-h-[266.041667vw] md:min-h-[957px] bg-[url('/v10/bg_primeira_dobra_mobile.png')] md:bg-[url('/v10/bg_primeira_dobra_desktop.png')]"
    >
      <div className="mx-auto relative w-full lg:max-w-[1180px] flex justify-center md:justify-start md:-translate-x-4 xl:-translate-x-10 2xl:-translate-x-16">
        <div className="w-full max-w-[440px] md:max-w-[557px] min-w-0">

          <div className="flex md:justify-start justify-center items-center">
            <Image
              src="/images/bldrc/logo_blindado_2027.png"
              alt="Logotipo 2027 Blindado"
              width={253}
              height={116}
              priority
              className="object-contain select-none pointer-events-none w-[clamp(120px,34vw,150px)] h-auto md:w-[252.55px] md:h-[116.17px]"
            />
          </div>

          <div className="mt-8 md:mt-10 mx-auto md:mx-0 w-full max-w-[337px] md:max-w-[557px]">
            {titleRedLine}
          </div>

          {redLine != null && (
            <div className="mt-4 md:mt-5 mb-5 md:mb-6 w-full max-w-[380px] md:max-w-[516px] mx-auto md:mx-0">
              {redLine}
            </div>
          )}

          <div className={`w-full max-w-lg mx-auto md:mx-0 ${redLine == null ? "mt-4" : ""}`}>

            <LeadCaptureForm
              formName={formName}
              onSubmit={onSubmit}
              submitError={submitError}
              submitLabel={
                <span className="inline-flex items-center justify-center gap-2">
                  PARTICIPAR GRATUITAMENTE
                  <ArrowUpRight size={18} />
                </span>
              }
              emailInputClassName="w-full h-[56px] px-5 py-3 bg-[#121212] text-white placeholder:text-[#8F8F8F] [font-family:'TikTok_Sans',sans-serif] font-normal text-[16px] leading-[120%] border border-[#2C2C2C] rounded-[8px]"
              ddiSelectClassName="h-[56px] py-3 !pl-10 pr-2 bg-[#121212] text-white [font-family:'TikTok_Sans',sans-serif] font-normal text-[16px] leading-[120%] border border-[#2C2C2C] !border-r-0 !rounded-tl-[8px] !rounded-bl-[8px] !rounded-tr-none !rounded-br-none focus:ring-0 focus:outline-none"
              phoneInputClassName="w-full !h-[56px] flex-1 min-w-0 px-3 py-3 bg-[#121212] text-white placeholder:text-[#8F8F8F] [font-family:'TikTok_Sans',sans-serif] font-normal text-[16px] leading-[120%] border border-[#2C2C2C] !border-l-0 !rounded-tl-none !rounded-bl-none !rounded-tr-[8px] !rounded-br-[8px] focus:outline-none"
              buttonClassName="w-full min-h-[56px] mt-0 rounded-[8px] text-[#121212] font-teramo font-bold py-4 px-4 text-[15px] md:text-[18px] transition-all hover:brightness-110 bg-[linear-gradient(135deg,#D5AC61_14.29%,#A77C31_85.71%)] shadow-[0px_10px_34px_0px_#D5AC6147]"
            />
          </div>

        </div>
      </div>
    </section>
  );
}