import Image from "next/image";
import Link from "next/link";

export default function Footer() {
	return (
		<div className="w-full bg-[#000000] px-4 pt-[60px] pb-[54px] md:px-8">
			<footer className="mx-auto flex w-full max-w-[1680px] flex-col items-center justify-center text-center [font-family:'TikTok_Sans',sans-serif]">

				<div className="text-[16px] font-normal leading-[140%] text-[#8F8F8F]">
					<p>Copyright © 2027 Blindado.</p>
					<p>Todos os direitos reservados.</p>
				</div>

				<div className="flex flex-wrap items-center justify-center gap-1 mt-5 text-[15px] md:text-[16px] leading-[140%] text-white">
					<Link
						href="https://bld.aliancadivergente.com.br/politica-de-privacidade"
						target="_blank"
						rel="noopener noreferrer"
						className="transition-colors duration-200 hover:text-[#D5AC61]"
					>
						Política de privacidade
					</Link>

					<span>|</span>

					<Link
						href="https://bld.aliancadivergente.com.br/termos-de-uso"
						target="_blank"
						rel="noopener noreferrer"
						className="transition-colors duration-200 hover:text-[#D5AC61]"
					>
						Termos de uso
					</Link>
				</div>

				<Image
					src="/images/logo-alianca-divergente.png"
					alt="Logomarca Aliança Divergente"
					width={250}
					height={32}
					priority
					className="object-contain w-[220px] md:w-[250px] max-w-full h-auto mt-9"
					style={{
						filter: "brightness(0) saturate(100%) invert(73%) sepia(38%) saturate(637%) hue-rotate(357deg) brightness(94%) contrast(91%)",
					}}
				/>

				<div className="mt-6 text-[14px] md:text-[15px] font-normal leading-[140%] text-[#8F8F8F]">
					<p>ALIANCA DIVERGENTE LTDA</p>
					<p>CNPJ: 59.301.463.0001-36</p>
				</div>

			</footer>
		</div>
	);
}