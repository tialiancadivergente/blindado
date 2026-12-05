"use client";

import React from "react";
import Image from "next/image";
import { LeadCaptureForm, LeadCaptureSubmitData } from "./lead-capture-form";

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
      className="relative w-full overflow-hidden bg-[#BEFAFB] bg-top bg-no-repeat bg-[length:100%_100%] bg-[url('/v7/bg_primeira_dobra_mobile.png')] md:bg-[url('/v7/bg_primeira_dobra_desktop.png')] [--hero-unit:0.208333333vw] min-h-[calc(var(--hero-unit)*827)] md:[--hero-unit:0.052083333vw] md:min-h-[calc(var(--hero-unit)*724)]"
    >
      <div className="relative w-full pt-[calc(var(--hero-unit)*177)] md:pt-[calc(var(--hero-unit)*119.07)]">

        <div className="hidden md:block absolute left-[calc(var(--hero-unit)*1206)] top-[calc(var(--hero-unit)*475)]">
          <Image
            src="/v7/logo_desktop.png"
            alt="Logotipo 2027 Blindado"
            width={384}
            height={170}
            priority
            className="w-[calc(var(--hero-unit)*384)] h-auto object-contain select-none pointer-events-none"
          />
        </div>

        <div className="relative mx-auto w-[calc(var(--hero-unit)*384.74)] md:mx-0 md:ml-[calc(var(--hero-unit)*561.97)]">

          <div className="md:hidden flex items-center justify-center gap-[calc(var(--hero-unit)*16)] bg-[#C0964B] rounded-t-[calc(var(--hero-unit)*16)] w-[calc(var(--hero-unit)*416)] ml-[calc(var(--hero-unit)*-16)] min-h-[calc(var(--hero-unit)*104)] px-[calc(var(--hero-unit)*22)]">
            <Image
              src="/v7/logo_mobile.png"
              alt="Logotipo 2027 Blindado"
              width={116}
              height={60}
              priority
              className="w-[calc(var(--hero-unit)*116)] h-auto object-contain select-none pointer-events-none"
            />

            <div className="font-battambang uppercase text-[#F4FBFB] text-[length:calc(var(--hero-unit)*12.5)] leading-[calc(var(--hero-unit)*17)]">
              <p className="font-normal">
                Workshop prático,<br />
                online e gratuito. <strong>Dias 11,<br />
                12 e 13 de Janeiro de 2027</strong>
              </p>
            </div>
          </div>

          <div className="hidden md:block font-battambang uppercase text-[#081F24] text-[length:calc(var(--hero-unit)*15.39)] leading-[calc(var(--hero-unit)*23.08)]">
            <p className="font-normal">
              Workshop prático, online e gratuito.
            </p>
            <p className="font-bold">
              Dias 11, 12 e 13 de Janeiro de 2027
            </p>
          </div>

          <div className="mt-[calc(var(--hero-unit)*20)] md:mt-[calc(var(--hero-unit)*21.79)]">
            {titleRedLine}
          </div>

          {redLine != null && (
            <div className="mt-[calc(var(--hero-unit)*5)]">
              {redLine}
            </div>
          )}

          <div className="w-full mt-[calc(var(--hero-unit)*32)] md:mt-[calc(var(--hero-unit)*10)] pb-[calc(var(--hero-unit)*32)]">
            <LeadCaptureForm
              formName={formName}
              onSubmit={onSubmit}
              submitError={submitError}
              submitLabel={<span>Quero me Inscrever</span>}
              emailInputClassName="w-full h-[calc(var(--hero-unit)*62)] px-[calc(var(--hero-unit)*26)] bg-[#006D7180] text-[#F4FBFB] placeholder:text-[#F4FBFB] font-mulish font-normal text-[length:calc(var(--hero-unit)*16)] border-0 rounded-none focus:outline-none focus:ring-0"
              ddiSelectClassName="h-[calc(var(--hero-unit)*62)] px-[calc(var(--hero-unit)*8)] bg-[#006D7180] text-[#F4FBFB] font-mulish text-[length:calc(var(--hero-unit)*16)] border-0 rounded-none focus:ring-0 focus:outline-none"
              phoneInputClassName="w-full flex-1 !h-[calc(var(--hero-unit)*62)] px-[calc(var(--hero-unit)*12)] bg-[#006D7180] text-[#F4FBFB] placeholder:text-[#F4FBFB] font-mulish font-normal text-[length:calc(var(--hero-unit)*16)] border-0 rounded-none focus:outline-none focus:ring-0"
              buttonClassName="w-full min-h-[calc(var(--hero-unit)*60)] mt-[calc(var(--hero-unit)*8)] bg-[#C0964B] text-white font-battambang font-bold text-[length:calc(var(--hero-unit)*23)] rounded-none transition-all hover:brightness-110"
            />
          </div>

        </div>
      </div>
    </section>
  );
}