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
      className="relative flex flex-col items-center justify-start overflow-hidden z-0 w-full pt-[clamp(38px,11.666667vw,56px)] md:pt-[clamp(55px,7.083333vw,136px)] pb-8 bg-[#080808] bg-top bg-no-repeat bg-[length:100%_auto] min-h-[255.833333vw] md:min-h-[49.270833vw] bg-[url('/v11/bg_primeira_dobra_mobile.png')] md:bg-[url('/v11/bg_primeira_dobra_desktop.png')]"
    >
      <div className="relative mx-auto w-full max-w-[1920px] flex justify-center md:justify-start">
        <div className="w-[79.166667%] max-w-[380px] md:w-[32.395833%] md:max-w-[622px] md:ml-[19.375%] min-w-0">

          <div className="flex justify-start items-center">
            <Image
              src="/images/bldrc/logo_blindado_2027.png"
              alt="Logotipo 2027 Blindado"
              width={253}
              height={116}
              sizes="(max-width: 767px) 190px, 225px"
              priority
              className="object-contain select-none pointer-events-none w-[clamp(135px,39.583333vw,190px)] md:w-[clamp(110px,11.71875vw,225px)] h-auto"
            />
          </div>

          <div className="mt-[clamp(20px,5.833333vw,28px)] md:mt-[clamp(18px,2.083333vw,40px)] w-full max-w-[380px] md:max-w-[622px]">
            {titleRedLine}
          </div>

          {redLine != null && (
            <div className="mt-4 md:mt-5 mb-6 md:mb-8 w-full max-w-[380px] md:max-w-[566.18px]">
              {redLine}
            </div>
          )}

          <div className={`w-full max-w-[380px] md:max-w-[622px] ${redLine == null ? "mt-4" : ""}`}>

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
              emailInputClassName="w-full h-[clamp(44px,11.666667vw,56px)] md:h-[clamp(40px,3.125vw,60px)] px-5 py-3 bg-[#121212] text-white placeholder:text-[#8F8F8F] [font-family:'TikTok_Sans',sans-serif] font-normal text-[14px] md:text-[16px] leading-[120%] border border-[#2C2C2C] rounded-[8px]"
              ddiSelectClassName="h-[clamp(44px,11.666667vw,56px)] md:h-[clamp(40px,3.125vw,60px)] py-3 !pl-10 pr-2 bg-[#121212] text-white [font-family:'TikTok_Sans',sans-serif] font-normal text-[14px] md:text-[16px] leading-[120%] border border-[#2C2C2C] !border-r-0 !rounded-tl-[8px] !rounded-bl-[8px] !rounded-tr-none !rounded-br-none focus:ring-0 focus:outline-none"
              phoneInputClassName="w-full !h-[clamp(44px,11.666667vw,56px)] md:!h-[clamp(40px,3.125vw,60px)] flex-1 min-w-0 px-3 py-3 bg-[#121212] text-white placeholder:text-[#8F8F8F] [font-family:'TikTok_Sans',sans-serif] font-normal text-[14px] md:text-[16px] leading-[120%] border border-[#2C2C2C] !border-l-0 !rounded-tl-none !rounded-bl-none !rounded-tr-[8px] !rounded-br-[8px] focus:outline-none"
              buttonClassName="w-full min-h-[clamp(48px,12.5vw,60px)] md:min-h-[clamp(44px,3.385417vw,65px)] mt-0 rounded-[8px] text-[#121212] font-teramo font-bold py-3 px-4 text-[clamp(12px,3.125vw,15px)] md:text-[clamp(12px,0.9375vw,18px)] transition-all hover:brightness-110 bg-[linear-gradient(135deg,#D5AC61_14.29%,#A77C31_85.71%)] shadow-[0px_10px_34px_0px_#D5AC6147]"
            />

          </div>
        </div>
      </div>
    </section>
  );
}