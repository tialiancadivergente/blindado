"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { useParams } from "next/navigation";
import { CalendarDays, Smartphone } from "lucide-react";
import { getEventConfigFromSlug } from "@/lib/config/event-config";
import {
  LeadCaptureForm,
  type LeadCaptureSubmitData,
} from "@/app/components/form/lead-capture-form";

interface ContainerProps {
  titleRedLine: ReactNode | null;
  redLine: ReactNode | null;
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
  const params = useParams();
  const event = getEventConfigFromSlug(params.slug);

  return (
    <section id="hero" className={`relative flex items-center overflow-hidden bg-gradient-to-r from-[#000000] via-[#0a3a4a] to-[#000000] mb-[-50px] lg:mb-[-150px] z-0`}>
      {/* Background com overlay */}
      <div className="absolute inset-0 bg-[url('/images/paper-texture.png')] bg-cover bg-center opacity-15"></div>

      <div className="container mx-auto px-4 pb-20 md:pb-32 pt-10 md:pt-16 relative">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-12 z-[0]">
          {/* Coluna da esquerda - Formulário */}
          <div className="w-full md:w-1/2 lg:w-2/5 mb-12 md:mb-0 text-center md:text-left">
            <div className="mb-8 flex justify-center md:justify-start">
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
            <div className="my-4">
              {!titleRedLine ? (
                <>
                  <p className="text-[#f4f0e1] text-xl mb-1">Faça seu diagnóstico de</p>
                  <h2 className="text-[#c0964b] text-3xl md:text-4xl font-bold mb-1">DEPENDÊNCIA</h2>
                  <h2 className="text-[#c0964b] text-3xl md:text-4xl font-bold mb-2">EMOCIONAL <span className="text-[#D3CAC0] text-2xl block md:inline">gratuito</span></h2>
                </>
              ) : (
                <>
                  {titleRedLine}
                </>
              )}
            </div>

            <p className="text-[#f4f0e1]/80 mb-8 max-w-md mx-auto md:mx-0">
              {redLine ? (
                <span className="text-[#f4f0e1] text-lg md:text-2xl">
                  {redLine}
                </span>
              ) : (
                <>
                  Descubra como <span className="font-bold">AUMENTAR O SEU NÍVEL DE PERMISSÃO</span> e melhorar seus
                  resultados nas finanças, nos relacionamentos e na saúde.
                </>
              )}
            </p>
            <div className="text-[#f4f0e1] text-lg mb-4 font-medium">
              <span className="text-[#f4f0e1]">Preencha os campos abaixo agora:</span>
            </div>
            <div className="w-full max-w-md mx-auto md:mx-0">
              <LeadCaptureForm
                disableUntilValid
                formName={formName}
                onSubmit={onSubmit}
                submitError={submitError}
                emailInputClassName="w-full px-4 py-3 h-12 rounded-md bg-[#f4f0e1]/90 text-[#07242c] border border-gray-300"
                ddiSelectClassName="py-3 pl-10 pr-2 h-12 rounded-l-md bg-[#f4f0e1]/90 text-[#07242c] border-r border-gray-300 focus:ring-0 focus:outline-none border border-gray-300"
                phoneInputClassName="flex-1 px-4 py-3 h-12 rounded-l-none rounded-r-md bg-[#f4f0e1]/90 text-[#07242c] focus:outline-none border border-gray-300"
                buttonClassName="w-full bg-custom-primary-gold text-white font-medium py-3 px-6 rounded-md transition-all hover:brightness-110 uppercase text-sm tracking-wider"
              />
            </div>
            <p className="text-[#C0964B] text-lg mt-4 text-center md:text-left" style={{ color: "#C0964B" }}>ONLINE E GRATUITO. 11, 12 e 13/01 ÀS 19H55</p>
          </div>

          {/* Coluna da direita - Imagem Hero */}
          <div className="w-full md:w-1/2 lg:w-3/5 relative flex justify-center md:justify-end mt-[-50px] mb-[-150px]">
            <div className="relative w-full" style={{ height: "540px" }}>
              <div className="absolute inset-0 flex items-center justify-center md:justify-end">
                <Image
                  src="/images/hero-images.png"
                  alt="Mentor e histórias de transformação"
                  width={600}
                  height={540}
                  priority
                  className="object-contain select-none pointer-events-none -mt-16 md:mt-0"
                  style={{
                    maxWidth: "100%",
                    height: "auto",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
