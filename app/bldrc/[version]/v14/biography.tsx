"use client";

import { handleScroll } from "@/lib/utils";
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
      className="relative flex flex-col items-center justify-start w-full h-auto md:min-h-[1142px] px-4 md:px-8 pt-8 pb-10 md:pb-16 overflow-hidden z-0 bg-[#BEFAFB] bg-top bg-no-repeat md:bg-cover bg-[url('/images/bldrc/v2/bg-blindado-elton-euler-mobile.webp')] md:bg-[url('/images/bldrc/v2/bg-blindado-elton-euler.webp')]"
    >
      <div className="mx-auto w-full max-w-[1200px] 2xl:max-w-[1360px] px-2 md:px-4">
        <div className="flex justify-center md:justify-end mt-[420px] md:mt-0 w-full">
          <div className="w-full max-w-[650px] md:w-1/2 text-[#07242C]">

            <h2 className="font-spectral text-[36px] md:text-[48px] 2xl:text-[56px] leading-[115%] font-bold text-[#006D71]">
              Elton Euler:
            </h2>

            <h3 className="font-spectral mt-5 md:mt-9 mb-6 md:mb-8 text-[21px] md:text-[26px] 2xl:text-[28px] leading-[130%] font-bold text-[#07242C]">
              Líder e Idealizador da Aliança Divergente
            </h3>

            <div className="flex flex-col gap-6 md:gap-8 2xl:gap-10 font-sans font-normal text-[16px] md:text-[18px] 2xl:text-[20px] leading-[145%] text-[#07242C]">

              <p>
                “Eu não dei certo na vida ensinando as pessoas a serem
                bem-sucedidas. Eu dei certo antes. Mas logo percebi que
                existiam muitas pessoas vivendo como eu vivia antes — se
                esforçando, acreditando, tentando... sem resultado. Foi
                quando eu decidi fazer por elas o que eu tinha conseguido
                fazer por mim.” — Elton Euler.
              </p>

              <p>
                Elton é um dos grandes exemplos de persistência e superação
                da atualidade. Alguém que conhece de perto a frustração de
                se dedicar ao máximo e ainda assim não ver a vida avançar.
              </p>

              <p>
                Antes de se tornar multimilionário e uma das principais
                referências em desenvolvimento humano no Brasil, Elton
                quebrou 17 vezes, chegou a acreditar que o sucesso não era
                para ele e até desistiu de empreender. Tentou levar uma
                “vida normal”, buscar um emprego, até perceber que aquilo
                não pagaria suas dívidas, suas contas — nem realizaria
                seus sonhos.
              </p>

              <p>
                Foi então que decidiu voltar para os negócios. Mas, dessa
                vez, consciente de que só esforço não seria suficiente.
                Ele precisava descobrir o que realmente estava faltando.
              </p>

              <p>
                Quando encontrou essa resposta, saiu das dívidas e se tornou
                milionário em menos de 3 anos. Desde então, já apoiou mais
                de 150 mil pessoas em 40 países, por meio de técnicas e
                métodos que entrega com uma clareza única — e que
                transformam a forma como as pessoas veem a própria vida
                e os resultados que constroem.
              </p>

              <p>
                Mentor, empresário, escritor e pesquisador, Elton tem a
                habilidade rara de te mostrar o que ninguém conseguiu e
                te fazer entender, de forma simples e direta, o que
                precisa mudar para 2027 não ser apenas mais um ano.
              </p>

              <p>
                Se você vem se esforçando, tentando mudar e mesmo assim
                sente que está sempre no mesmo lugar, talvez tudo o que
                você precise hoje seja exatamente isso: um encontro com
                ele no Blindado 2027.
              </p>

              <p>
                No Blindado 2027, você vai entender o que pode estar te travando 
                e quais passos dar para mudar isso. Não perca essa oportunidade.
              </p>

              <p>
                Resultados individuais variam. Este evento não garante ganhos financeiros. 
              </p>

            </div>

            <div className="w-full mt-6 md:mt-8">
              <ButtonParticipate />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}