"use client";

import Image from "next/image";
import Link from "next/link";

export default function Footer() {
	return (
		<div className="w-full bg-[#031B22] bg-[radial-gradient(50%_75.08%_at_50%_100.2%,_rgba(16,68,72,0.5)_0%,_rgba(16,68,72,0.2)_34.73%,_rgba(16,68,72,0)_100%)] py-16 px-8 lg:px-16">
			<footer
				className="
					mx-auto
					flex
					w-full
					max-w-[1680px]
					flex-col
					items-center
					justify-between
					gap-8
					lg:flex-row
					lg:gap-8
				"
			>
				<div className="hidden font-raleway text-[14px] font-normal leading-[135%] text-white lg:block lg:text-left">
					<p>COPYRIGHT © 2027 Blindado.</p>
					<p>Todos os direitos reservados.</p>
				</div>

				<Link href="/" className="flex justify-center">
					<Image
						src="/images/logo-alianca-divergente.png"
						alt="Logomarca Aliança Divergente"
						width={250}
						height={32}
						priority
						className="object-contain"
					/>
				</Link>

				<div className="block text-center font-raleway text-[14px] font-normal leading-[135%] text-white lg:hidden">
					<p>COPYRIGHT © 2027 Blindado.</p>
					<p>Todos os direitos reservados.</p>
				</div>

				<div className="flex flex-col items-center lg:items-start">
					<div className="flex items-center gap-2">
						<Link
							href="https://bldrc.aliancadivergente.com.br/politica-de-privacidade"
							target="_blank"
							rel="noopener noreferrer"
							className="font-raleway text-[14px] leading-[135%] text-white transition-colors duration-200 hover:text-[#C0964B]"
						>
							Política de privacidade
						</Link>

						<span className="font-raleway text-[14px] leading-[135%] text-white">
							|
						</span>

						<Link
							href="https://bldrc.aliancadivergente.com.br/termos-de-uso"
							target="_blank"
							rel="noopener noreferrer"
							className="font-raleway text-[14px] leading-[135%] text-white transition-colors duration-200 hover:text-[#C0964B]"
						>
							Termos de uso
						</Link>
					</div>

					<p className="text-center font-raleway text-[12px] leading-[135%] text-white lg:text-left">
						ALIANCA DIVERGENTE LTDA - CNPJ: 59.301.463.0001-36
					</p>
				</div>
			</footer>
		</div>
	);
}