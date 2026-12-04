"use client";

import React from "react";
import Image from "next/image";

function ResponsiveLines({ lines, mobileLines }: {
  lines: React.ReactNode[];
  mobileLines?: React.ReactNode[];
}) {
  const renderLines = (items: React.ReactNode[]) => items.map((line, index) => (
    <span key={index} className="block whitespace-nowrap md:whitespace-normal">{line}</span>
  ));

  return mobileLines ? (
    <>
      <span className="hidden md:block">{renderLines(lines)}</span>
      <span className="block md:hidden">{renderLines(mobileLines)}</span>
    </>
  ) : <>{renderLines(lines)}</>;
}

function CircumflexE() {
  return (
    <span className="relative inline-block">
      <span className="sr-only">Ê</span>
      <span aria-hidden="true">E<span className="absolute left-1/2 top-[0.12em] h-[0.30em] w-[0.30em] -translate-x-1/2 rotate-45 border-l-[0.12em] border-t-[0.12em] border-current" /></span>
    </span>
  );
}

function CedillaC() {
  return (
    <span className="relative inline-block">
      <span className="sr-only">ç</span>
      <span aria-hidden="true">c<span className="absolute left-1/2 top-[0.82em] h-[0.18em] w-[0.18em] -translate-x-1/2 rotate-[20deg] rounded-full border-l-[0.10em] border-b-[0.10em] border-current" /></span>
    </span>
  );
}

export default function Biography() {
  return (
    <section
      id="elton-section"
      aria-labelledby="elton-title"
      className="relative w-full overflow-hidden [--bio-unit:0.21141649vw] md:[--bio-unit:0.052083333vw]"
    >
      <Image
        src="/v7/bg_segunda_dobra_mobile.png"
        alt=""
        width={473}
        height={1700}
        sizes="100vw"
        unoptimized
        className="block w-full h-auto md:hidden select-none pointer-events-none"
      />

      <Image
        src="/v7/bg_sugunda_dobra_desktop.png"
        alt=""
        width={1920}
        height={1296}
        sizes="100vw"
        unoptimized
        className="hidden md:block w-full h-auto select-none pointer-events-none"
      />

      <div className="absolute inset-0">

        <div className="absolute top-[calc(var(--bio-unit)*46)] md:top-[calc(var(--bio-unit)*45)] w-full">

          <div className="mx-auto grid w-[calc(var(--bio-unit)*398)] grid-cols-1 gap-[calc(var(--bio-unit)*22)] text-[#F4FBFB] md:mx-0 md:ml-[calc(var(--bio-unit)*530)] md:w-auto md:grid-cols-[calc(var(--bio-unit)*445)_calc(var(--bio-unit)*455)] md:gap-[calc(var(--bio-unit)*52)] md:text-[#081F24]">

            <div>
              <h2 id="elton-title" className="font-battambang font-bold text-[length:calc(var(--bio-unit)*49.5)] leading-[calc(var(--bio-unit)*45)] md:text-[length:calc(var(--bio-unit)*54)] md:leading-[110%]">
                Elton Euler:
              </h2>

              <h3 className="font-battambang font-bold mt-[calc(var(--bio-unit)*22)] mb-[calc(var(--bio-unit)*24)] text-[length:calc(var(--bio-unit)*33.2)] leading-[calc(var(--bio-unit)*33.2)] md:mt-[calc(var(--bio-unit)*26)] md:text-[length:calc(var(--bio-unit)*36)] md:leading-[108%]">
                Líder e Idealizador<br />
                <span className="whitespace-nowrap">da Alian<CedillaC />a Divergente.</span>
              </h3>

              <div className="flex flex-col gap-[calc(var(--bio-unit)*22)] md:gap-[calc(var(--bio-unit)*26)]">

                <p className="font-darker-grotesque font-bold text-[length:calc(var(--bio-unit)*21.2)] leading-[125%] tracking-[-0.01em] md:font-mulish md:text-[length:calc(var(--bio-unit)*20)] md:leading-[calc(var(--bio-unit)*31.3)] md:tracking-normal">
                  <ResponsiveLines lines={[
                    "“Eu não dei certo na vida ensinando as",
                    "pessoas a serem bem-sucedidas. Eu dei certo",
                    "antes. Mas logo percebi que existiam muitas",
                    "pessoas vivendo como eu vivia antes, se",
                    "esforçando, acreditando, tentando... sem",
                    "resultado. Foi quando eu decidi fazer por elas",
                    "o que eu tinha conseguido fazer por mim.”",
                  ]} />
                </p>

                <p className="font-darker-grotesque font-normal text-[length:calc(var(--bio-unit)*22.6)] leading-[125%] tracking-[-0.01em] text-[#F4FBFB] md:font-mulish md:font-light md:text-[length:calc(var(--bio-unit)*20)] md:leading-[calc(var(--bio-unit)*31.3)] md:tracking-normal md:text-[#081F24]">
                  <ResponsiveLines lines={[
                    "Depois de alguns meses afastado dos palcos",
                    "em eventos abertos ao grande público, Elton",
                    "Euler retorna com uma missão especial: ajudar",
                    "mais pessoas a começarem 2027 blindadas.",
                  ]} />
                </p>

              </div>
            </div>

            <div className="flex flex-col gap-[calc(var(--bio-unit)*22)] font-darker-grotesque font-normal text-[length:calc(var(--bio-unit)*22.6)] leading-[125%] tracking-[-0.01em] text-[#F4FBFB] md:font-mulish md:font-light md:gap-[calc(var(--bio-unit)*26)] md:pt-[calc(var(--bio-unit)*30)] md:text-[length:calc(var(--bio-unit)*20)] md:leading-[calc(var(--bio-unit)*31.3)] md:tracking-normal md:text-[#081F24]">

              <p>
                <ResponsiveLines lines={[
                  "Criador da Teoria da Permissão, empresário,",
                  "terapeuta, escritor e pesquisador, Elton já",
                  "apoiou mais de 150 mil pessoas em 40 países",
                  "e se tornou uma das principais referências em",
                  "desenvolvimento humano no Brasil.",
                ]} />
              </p>

              <p>
                <ResponsiveLines lines={[
                  "Sua metodologia nasceu da necessidade de",
                  "encontrar uma resposta para uma pergunta que,",
                  "durante muito tempo, fez parte da sua própria",
                  "história: por que algumas pessoas se esforçam",
                  "tanto, sabem o que precisa ser feito e, ainda",
                  "assim, não conseguem avançar na vida?",
                ]} />
              </p>

              <p>
                <ResponsiveLines lines={[
                  "Ao encontrar essa resposta, Elton transformou a",
                  "sua própria realidade e decidiu compartilhar com",
                  "outras pessoas aquilo que havia descoberto.",
                ]} />
              </p>

            </div>
          </div>
        </div>

        <div className="absolute top-[calc(var(--bio-unit)*1095)] md:top-[calc(var(--bio-unit)*695)] w-full">

          <div className="ml-[calc(var(--bio-unit)*58)] flex w-[calc(var(--bio-unit)*350)] flex-col gap-[calc(var(--bio-unit)*22)] text-[#081F24] md:ml-[calc(var(--bio-unit)*530)] md:w-[calc(var(--bio-unit)*455)] md:gap-[calc(var(--bio-unit)*20)] md:text-[#F4FBFB]">

            <h3 className="font-battambang font-bold uppercase text-[length:calc(var(--bio-unit)*15.8)] leading-[calc(var(--bio-unit)*23.7)] tracking-[0.05em] md:text-[length:calc(var(--bio-unit)*18.8)] md:leading-[calc(var(--bio-unit)*25.8)]">
              <ResponsiveLines lines={[
                "Agora, ele retorna",
                "aos palcos para conduzir",
                "gratuitamente um diagnóstico",
                <>guiado de depend<CircumflexE />ncia emocional</>,
                "durante o 2027 Blindado.",
              ]} />
            </h3>

            <p className="font-darker-grotesque font-bold text-[length:calc(var(--bio-unit)*19.5)] leading-[125%] tracking-[-0.01em] md:font-mulish md:font-light md:text-[length:calc(var(--bio-unit)*16.4)] md:leading-[calc(var(--bio-unit)*27)] md:tracking-normal">
              <ResponsiveLines
                lines={[
                  "Uma oportunidade de aprender diretamente com o",
                  "criador da Teoria da Permissão e identificar as",
                  "armadilhas emocionais que podem estar impedindo",
                  "você de ganhar mais dinheiro, ultrapassar o seu teto",
                  "financeiro e avançar na direção do seu Sonho Grande.",
                ]}
                mobileLines={[
                  "Uma oportunidade de aprender diretamente",
                  "com o criador da Teoria da Permissão e",
                  "identificar as armadilhas emocionais que",
                  "podem estar impedindo você de ganhar mais",
                  "dinheiro, ultrapassar o seu teto financeiro e",
                  "avançar na direção do seu Sonho Grande.",
                ]}
              />
            </p>

            <h3 className="font-battambang font-bold uppercase text-[length:calc(var(--bio-unit)*15.8)] leading-[calc(var(--bio-unit)*23.7)] tracking-[0.05em] md:text-[length:calc(var(--bio-unit)*18.8)] md:leading-[calc(var(--bio-unit)*25.8)]">
              <ResponsiveLines
                lines={[
                  "Nos dias 11, 12 e 13 de janeiro,",
                  <>voc<CircumflexE /> terá acesso a uma experi<CircumflexE />ncia</>,
                  "100% online, prática e gratuita.",
                ]}
                mobileLines={[
                  "Nos dias 11, 12 e 13 de",
                  <>janeiro, voc<CircumflexE /> terá acesso a</>,
                  <>uma experi<CircumflexE />ncia 100%</>,
                  "online, prática e gratuita.",
                ]}
              />
            </h3>

            <p className="font-darker-grotesque font-normal text-[length:calc(var(--bio-unit)*14.4)] leading-[125%] tracking-[-0.01em] md:font-mulish md:font-light md:text-[length:calc(var(--bio-unit)*13.5)] md:leading-[calc(var(--bio-unit)*21)] md:tracking-normal">
              <ResponsiveLines
                lines={[
                  "Se você vem se esforçando, tentando mudar e, mesmo assim, sente",
                  "que está sempre no mesmo lugar, talvez o que esteja faltando seja",
                  "justamente o que Elton quer te ajudar a descobrir nesse encontro.",
                  <strong className="font-bold">Não perca a oportunidade de começar 2027 blindado.</strong>,
                ]}
                mobileLines={[
                  "Se você vem se esforçando, tentando mudar e,",
                  "mesmo assim, sente que está sempre no mesmo lugar,",
                  "talvez o que esteja faltando seja justamente o que",
                  "Elton quer te ajudar a descobrir nesse encontro. Não",
                  "perca a oportunidade de começar 2027 blindado.",
                ]}
              />
            </p>

          </div>
        </div>

      </div>
    </section>
  );
}