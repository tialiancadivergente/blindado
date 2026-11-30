"use client";

import { handleScroll } from "@/lib/utils";
import React from "react";

export default function Biography() {

	const ButtonParticipate = () => {
		return (
			<button
				onClick={handleScroll}
				className="
					w-full md:w-[512px]
					h-[56px] md:h-[66px]
					flex items-center justify-center
					font-spectral font-bold
					text-black
					py-[16px]
					text-base md:text-xl
					transition-all hover:brightness-110
					bg-[#C0964B]
				"
			>
				Destravar Acesso
			</button>
		);
	};

	return (
		<section
			className={`min-h-[2060px] md:h-[1608px] md:min-h-[1608px] flex flex-col items-center p-4 md:p-0 justify-start overflow-hidden bg-[#031B22] bg-[url('/images/oro/v3/biografia_ramon_mobile.webp')] md:bg-[url('/images/oro/v3/biografia_ramon.webp')] bg-cover bg-top md:bg-center z-0`}
		>
			<div className="mx-auto px-4 w-full max-w-[1200px]">

				<div className="flex justify-center md:justify-end mt-[800px] md:mt-[150px] w-full">
					<div className="w-full max-w-[512px] text-[#F4F0E1]">

						<h2 className="font-spectral text-[36px] md:text-[45px]/[54px] font-bold text-[#C0964B]">
							Elton Euler:
						</h2>

						<h3 className="font-spectral mt-4 mb-6 text-xl md:text-2xl font-bold">
							Líder e Idealizador da Aliança Divergente
						</h3>

						<div className="flex flex-col gap-6 font-regular font-raleway">

							<p>
								“Eu não dei certo na vida ensinando as pessoas a serem bem-sucedidas. Eu dei certo antes. Mas logo percebi que existiam muitas pessoas vivendo como eu vivia antes — se esforçando, acreditando, tentando... sem resultado. Foi quando eu decidi fazer por elas o que eu tinha conseguido fazer por mim.” — Elton Euler.
							</p>

							<p>
								Elton é um dos grandes exemplos de persistência e superação da atualidade. Alguém que conhece de perto a frustração de se dedicar ao máximo e ainda assim não ver a vida avançar.
							</p>

							<p>
								Antes de se tornar multimilionário e uma das principais referências em desenvolvimento humano no Brasil, Elton quebrou 17 vezes, chegou a acreditar que o sucesso não era para ele e até desistiu de empreender. Tentou levar uma “vida normal”, buscar um emprego, até perceber que aquilo não pagaria suas dívidas, suas contas — nem realizaria seus sonhos.
							</p>

							<p>
								Foi então que decidiu voltar para os negócios. Mas, dessa vez, consciente de que só esforço não seria suficiente. Ele precisava descobrir o que realmente estava faltando.
							</p>

							<p>
								Quando encontrou essa resposta, saiu das dívidas e se tornou milionário em menos de 3 anos. Desde então, já apoiou mais de 150 mil pessoas em 40 países, por meio de técnicas e métodos que entrega com uma clareza única — e que transformam a forma como as pessoas veem a própria vida e os resultados que constroem.
							</p>

							<p>
								Terapeuta, empresário, escritor e pesquisador, Elton tem a habilidade rara de te mostrar o que ninguém conseguiu e te fazer entender, de forma simples e direta, o que precisa mudar para 2026 não ser apenas mais um ano.
							</p>

							<p>
								Se você vem se esforçando, tentando mudar e mesmo assim sente que está sempre no mesmo lugar, talvez tudo o que você precise hoje seja exatamente isso: um encontro com ele no Blindado 2026.
							</p>

							<p>
								Você pode ser o próximo a romper esse ciclo e construir uma virada real. Não perca essa oportunidade.
							</p>

							<ButtonParticipate />

						</div>
					</div>
				</div>
			</div>
		</section>
	);
}