"use client";

import { handleScroll } from "@/lib/utils";
import Image from "next/image";
import React from "react";

export default function Biography() {
  const ButtonParticipate = () => {
    return (
      <button
        type="button"
        onClick={handleScroll}
        className="w-full min-h-[56px] md:min-h-[76px] bg-[#C0964B] text-[#000000] font-spectral font-bold text-[20px] md:text-[24px] rounded-none py-4 px-6 transition-all hover:brightness-110"
      >
        Destravar Acesso
      </button>
    );
  };
  

  return (
    <section
      id="elton-section"
      className="flex flex-col items-center md:px-8 px-4 md:py-8 pt-8 justify-start overflow-hidden z-0 bg-[#BEFAFB] bg-top sm:bg-top bg-cover bg-no-repeat w-full h-full md:min-h-[1057px] font-battambang md:bg-[url('/images/bldrc/bg-blindado-elton-euler.webp')]"
    >
      <div className="container mx-auto px-4 md:pb-10 pb-2 relative lg:w-[1080px] w-full flex flex-col items-end justify-center">
        <div className="md:w-1/2 w-full flex flex-col items-start justify-center md:mt-12 mt-0 gap-6">
          <p className="text-[#006D71] text-[44px] font-bold font-battambang">
            Elton Euler
          </p>

          <p className="text-[#07242C] text-[22px] font-bold font-battambang">
            Líder e Idealizador da Aliança Divergente
          </p>

          <div className="text-[#07242C] text-base font-normal font-inter space-y-8">
            <p>
              “Eu não dei certo na vida ensinando as pessoas a serem
              bem-sucedidas. Eu dei certo antes. Mas logo percebi que existiam
              muitas pessoas vivendo como eu vivia antes, se esforçando,
              acreditando, tentando… sem resultado. Foi quando eu decidi
              fazer por elas o que eu tinha conseguido fazer por mim.”
            </p>

            <p>
              Depois de alguns meses afastado dos palcos em eventos abertos
              ao grande público, Elton Euler retorna com uma missão especial:
              ajudar mais pessoas a começarem 2027 blindadas.
            </p>

            <p>
              Criador da Teoria da Permissão, empresário, terapeuta, escritor
              e pesquisador, Elton já apoiou mais de 150 mil pessoas em 40
              países e se tornou uma das principais referências em
              desenvolvimento humano no Brasil.
            </p>

            <p>
              Sua metodologia nasceu da necessidade de encontrar uma resposta
              para uma pergunta que, durante muito tempo, fez parte da sua
              própria história: por que algumas pessoas se esforçam tanto,
              sabem o que precisa ser feito e, ainda assim, não conseguem
              avançar na vida?
            </p>

            <p>
              Ao encontrar essa resposta, Elton transformou a sua própria
              realidade e decidiu compartilhar com outras pessoas aquilo que
              havia descoberto.
            </p>

            <p>
              Agora, ele retorna aos palcos para conduzir gratuitamente um
              Diagnóstico Guiado de Dependência Emocional durante o 2027
              Blindado.
            </p>

            <p>
              Uma oportunidade de aprender diretamente com o criador da
              Teoria da Permissão e identificar as armadilhas emocionais que
              podem estar impedindo você de ganhar mais dinheiro, ultrapassar
              o seu teto financeiro e avançar na direção do seu Sonho Grande.
            </p>

            <p>
              Nos dias 11, 12 e 13 de janeiro, você terá acesso a uma
              experiência 100% online, prática e gratuita.
            </p>

            <p>
              Se você vem se esforçando, tentando mudar e, mesmo assim, sente
              que está sempre no mesmo lugar, talvez o que esteja faltando
              seja justamente o que Elton quer te ajudar a descobrir nesse
              encontro.
            </p>

            <p>
              Não perca a oportunidade de começar 2027 blindado
            </p>
          </div>

          <ButtonParticipate />
        </div>
      </div>

      <div className="md:hidden block">
        <Image
          src="/images/bldrc/bg-blindado-elton-euler-mobile.webp"
          alt="Picture"
          width={470}
          height={577}
        />
      </div>
    </section>
  );
}