"use client";

import React from "react";
import { useState, useEffect } from "react";
import { Phone } from "lucide-react";
import Image from "next/image";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import { getTagIdByTemperature } from "@/lib/temperature-utils";
import Footer from "@/components/footer";

export default function Formv1({ theme = "2" }: { theme?: string }) {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [temperatura, setTemperatura] = useState<string | null>(null);
  const [tipo, setTipo] = useState<string | null>(null);
  const [versao, setVersao] = useState<string | null>(null);
  const [formFields, setFormFields] = useState<Record<string, string> | null>(
    null
  );
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [ddi, setDdi] = useState("+55");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [domain, setDomain] = useState<string>("");
  const [redLine, setRedLine] = useState<string | null>(null);
  const [titleRedLine, setTitleRedLine] = useState<React.ReactNode | null>(
    null
  );
  const [isLogo, setIsLogo] = useState(true);
  const [isDark, setIsDark] = useState(true);
  const [isPicture, setIsPicture] = useState(false);
  const [percent, setPercent] = useState<string | null>(null);
  const [tagId, setTagId] = useState<number | null>(null);
  const [themeValue, setThemeValue] = useState<string>(theme);
  const fullUrl = Object.values(params).flat().join("/");

  const launch = "[BLD][JAN26]";

  const handleClick = () => {
    setIsSubmitting(true);

    setTimeout(() => {
      const element = document.getElementById("hero-section");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      } else {
        console.error("Elemento com id 'cadastro' não encontrado");
      }
      setIsSubmitting(false);
    }, 100);
  };

  const themeBackgroundMap: Record<string, string> = {
    "1": "/images/bldrc/bg-blindado.webp",
    "2": "/images/v4/BG-ORO.webp",
  };

  const themeMobileBackgroundMap: Record<string, string> = {
    "2": "/images/v4/ORO-Mobile.webp",
    "1": "/images/bldrc/bg-blindado-mobile.webp",
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const currentDomain = window.location.hostname;
      console.log("Current domain:", currentDomain);
      setDomain(currentDomain);
    }
  }, []);

  useEffect(() => {
    if (searchParams) {
      const utmParams: Record<string, string> = {};
      let hasUtm = false;

      const utmKeys = [
        "utm_source",
        "utm_medium",
        "utm_campaign",
        "utm_term",
        "utm_content",
        "utm_id",
      ];

      utmKeys.forEach((key) => {
        const value = searchParams.get(key);
        if (value) {
          utmParams[key] = value;
          hasUtm = true;
        }
      });

      searchParams.forEach((value, key) => {
        if (!utmKeys.includes(key) && key !== "temperatura") {
          utmParams[key] = value;
          hasUtm = true;
        }
      });

      if (hasUtm) {
        console.log("UTM params:", utmParams);
        setFormFields(utmParams);
      }
    }
  }, [searchParams]);

  const benefitsMapping = [
    {
      id: "h1",
      isPicture: false,
      isLogo: true,
      title: (
        <div className="w-full max-w-[450px] md:max-w-[450px] mx-auto md:mx-0 flex flex-col gap-2 md:gap-5">
          <span className="text-[#F5C43F] font-bold font-battambang text-base md:text-[22px] leading-snug">
            Workshop prático, online e gratuito
          </span>

          <h1 className="font-battambang font-bold text-white text-[22px] leading-[1.3] md:text-[30px] md:leading-[1.33]">
            DESCUBRA COMO SE LIVRAR DO QUE TE IMPEDIU DE FAZER O QUE VOCÊ
            GOSTARIA DE TER FEITO EM 2025, MAS NÃO FEZ, MESMO SABENDO COMO FAZER
          </h1>
        </div>
      ),
      text: (
        <p className="font-mulish w-full max-w-[450px] md:max-w-[450px] mx-auto md:mx-0 text-[#F4F0E1] text-[18px] leading-[1.4] md:text-2xl md:leading-[1.3]">
          Se você não aplicar esse programa, seu ano novo vai ser roubado de novo!
        </p>
      ),
    },
    {
      id: "h2",
      isPicture: false,
      isLogo: true,
      title: (
        <div className="w-full max-w-[450px] md:max-w-[486px] mx-auto md:mx-0 flex flex-col gap-2 md:gap-2">
          <span className="text-[#F5C43F] font-bold font-mulish text-base md:text-[22px] leading-snug">
            Workshop prático, online e gratuito
          </span>

          <h1 className="font-battambang font-bold text-white text-[22px] leading-[1.3] md:text-[30px] md:leading-[1.3]">
            DESCUBRA COMO SE LIVRAR DO QUE TE IMPEDIU DE FAZER O QUE VOCÊ
            GOSTARIA DE TER FEITO EM 2025, MAS NÃO FEZ, MESMO SABENDO COMO FAZER
          </h1>
        </div>
      ),
      text: (
        <p className="font-mulish w-full max-w-[450px] md:max-w-[486px] mx-auto md:mx-0 text-[#F4F0E1] text-[18px] leading-[1.4] md:text-2xl md:leading-[1.3]">
          Se você não aplicar esse programa, seu ano novo vai ser roubado de novo!
        </p>
      ),
    },
    {
      id: "h3",
      isPicture: false,
      isLogo: true,
      title: (
        <div className="w-full max-w-[450px] md:max-w-[486px] mx-auto md:mx-0 flex flex-col gap-2 md:gap-2">
          <span className="text-[#F5C43F] font-bold font-mulish text-base md:text-[22px] leading-snug">
            Workshop prático, online e gratuito
          </span>

          <h1 className="font-battambang font-bold text-white text-[22px] leading-[1.3] md:text-[32px] md:leading-[1.3]">
            DESCUBRA COMO SE LIVRAR DO QUE TE IMPEDIU DE FAZER O QUE VOCÊ
            GOSTARIA DE TER FEITO EM 2025, MAS NÃO FEZ, MESMO SABENDO COMO FAZER
          </h1>
        </div>
      ),
      text: (
        <p className="font-mulish w-full max-w-[450px] md:max-w-[486px] mx-auto md:mx-0 text-[#F4F0E1] text-[18px] leading-[1.4] md:text-2xl md:leading-[1.3]">
          Se você não aplicar esse programa, seu ano novo vai ser roubado de novo!
        </p>
      ),
    },
  ];

  useEffect(() => {
    if (params && params.temperature) {
      console.log("temperatura param", params.temperature);
      let tipoValue = params.headline;
      const versaoValue = params.version;
      const temperaturaValue = params.temperature;
      const isDarkValue = params.theme;

      const currentTheme = theme;
      setThemeValue(currentTheme);

      if (isDarkValue === "2") {
        setIsDark(false);
      } else {
        setIsDark(true);
      }

      const redLineVersion = params.headline;
      tipoValue = `redline-${redLineVersion}`;
      console.log("RedLine Version:", redLineVersion);

      const redLineText = benefitsMapping.find(
        (benefit) => benefit.id === redLineVersion
      )?.text;

      const titleRedLineText = benefitsMapping.find(
        (benefit) => benefit.id === redLineVersion
      )?.title;

      const _isLogo = benefitsMapping.find(
        (benefit) => benefit.id === redLineVersion
      )?.isLogo;

      const _isPicture = benefitsMapping.find(
        (benefit) => benefit.id === redLineVersion
      )?.isPicture;

      if (redLineText) {
        setRedLine(redLineText as unknown as string);
        console.log("RedLine:", redLineText);
      }

      if (titleRedLineText) {
        setTitleRedLine(titleRedLineText);
        console.log("Title RedLine:", titleRedLineText);
      }

      if (_isPicture !== undefined) {
        setIsPicture(_isPicture);
      }

      if (_isLogo !== undefined) {
        setIsLogo(_isLogo);
      }

      console.log("Tipo:", tipoValue);
      console.log("Versão:", versaoValue);
      console.log("Temperatura:", temperaturaValue);

      setTipo(tipoValue);
      setVersao(versaoValue as string);
      setTemperatura(temperaturaValue as string);

      const calculatedTagId = getTagIdByTemperature(
        temperaturaValue as string
      );
      setTagId(calculatedTagId);
      console.log("TagId definido:", calculatedTagId);
    }
  }, [params]);

  const buildRedirectUrl = () => {
    const basePath = `/quest/${params.headline}/${params.version}/${
      params.temperature
    }/${params.slug?.[0] || ""}/${isDark ? "1" : "2"}/typ`;

    const queryParams = new URLSearchParams();
    queryParams.append("email", email);
    queryParams.append(
      "phone",
      `${ddi}${whatsapp.replace(/\s+|-|\(|\)|\./g, "")}`
    );

    if (formFields) {
      Object.entries(formFields).forEach(([key, value]) => {
        queryParams.append(key, value);
      });
    }

    return `${basePath}?${queryParams.toString()}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const cleanedPhone = whatsapp.replace(/\s+|-|\(|\)|\./g, "");

      const fullPhone = `${ddi}${cleanedPhone}`;

      const payload: Record<string, any> = {
        email,
        phone: fullPhone,
        temperature: temperatura,
        tipo,
        version: versao,
        parametroCompleto: fullUrl,
        domain,
        uri: domain,
        tagId: tagId,
        launch,
        path: window.location.pathname,
      };

      if (formFields) {
        payload.formFields = formFields;
      }

      const response = await fetch("/api/register-lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Falha ao registrar lead");
      }

      const leadData: Record<string, any> = {
        email,
        whatsapp: fullPhone,
        temperature: temperatura,
        tipo,
        version: versao,
        launch,
        domain,
        parametroCompleto: fullUrl,
        date: new Date().toISOString(),
      };

      if (formFields) {
        leadData.formFields = formFields;
      }

      const leads = JSON.parse(localStorage.getItem("leads") || "[]");
      leads.push(leadData);
      localStorage.setItem("leads", JSON.stringify(leads));

      setSuccess(true);
    } catch (error) {
      console.error("Erro ao enviar dados:", error);
    } finally {
      setIsSubmitting(false);

      setTimeout(() => {
        const redirectUrl = buildRedirectUrl();

        const funnels = {
          q: "https://sf.aliancadivergente.com.br/sf/?sfunnel=48",
          m: "https://sf.aliancadivergente.com.br/sf/?sfunnel=39",
          f: "https://sf.aliancadivergente.com.br/sf/?sfunnel=31",
        };

        const currentUrl = new URL(window.location.href);
        const currentParams = new URLSearchParams(currentUrl.search);

        Object.keys(funnels).forEach((key) => {
          const url = new URL(funnels[key as keyof typeof funnels]);

          currentParams.forEach((value, param) => {
            url.searchParams.append(param, value);
          });

          const fullPhone = whatsapp.replace(/\s+|-|\(|\)|\./g, "");

          url.searchParams.append("email", email);
          url.searchParams.append("phone", fullPhone);
          url.searchParams.append("country", ddi.replace("+", ""));

          funnels[key as keyof typeof funnels] = url.toString();
        });

        // if (Object.keys(funnels).includes(temperatura || '')) {
        //   window.location.href = funnels[temperatura as keyof typeof funnels];
        //   return;
        // }

        if (typeof window !== "undefined") {
          window.history.pushState({}, "", redirectUrl);
        }

        if (typeof window !== "undefined") {
          window.location.href = redirectUrl;
        }
      }, 1500);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (name === "whatsapp") {
      const numericValue = value.replace(/\D/g, "");

      let formattedValue = numericValue;

      if (ddi === "+55") {
        if (numericValue.length <= 2) {
          formattedValue = numericValue;
        } else if (numericValue.length <= 7) {
          formattedValue = `(${numericValue.slice(0, 2)}) ${numericValue.slice(
            2
          )}`;
        } else {
          formattedValue = `(${numericValue.slice(0, 2)}) ${numericValue.slice(
            2,
            7
          )}-${numericValue.slice(7, 11)}`;
        }
      } else {
        if (numericValue.length > 3 && numericValue.length <= 7) {
          formattedValue = `${numericValue.slice(0, 3)}-${numericValue.slice(
            3
          )}`;
        } else if (numericValue.length > 7) {
          formattedValue = `${numericValue.slice(0, 3)}-${numericValue.slice(
            3,
            7
          )}-${numericValue.slice(7)}`;
        }
      }

      setWhatsapp(formattedValue);
    } else {
      setWhatsapp(value);
    }
  };

  const backgroundImage =
    themeBackgroundMap[themeValue] || themeBackgroundMap["2"];

  const backgroundImageMobile =
    themeMobileBackgroundMap[themeValue] || themeMobileBackgroundMap["2"];

  return (
    <div>
      <style
        dangerouslySetInnerHTML={{
          __html: `
          #hero-section {
            background-image: url('${backgroundImage}');
          }
          #elton-section {
            background-image: url('/images/bldrc/bg-blindado-elton-euler.webp');
          }
          @media (max-width: 767px) {
            #hero-section {
              background-image: url('/images/bldrc/bg-blindado-mobile.webp');
            }
            #elton-section {
              background-image: none;
            }
          }
        `,
        }}
      />

      <section
        id="hero-section"
        className="flex flex-col items-center md:px-8 md:py-8 pb-4 justify-start overflow-hidden z-0 bg-[#012224] bg-top md:bg-top bg-cover bg-no-repeat w-full md:h-full md:min-h-screen h-[1208px] font-battambang"
      >
        <div
          className={`lg:container mx-auto md:px-4 pb-10 relative lg:w-[1080px] w-full`}
        >
          <div className="w-full">
            {isLogo && (
              <div
                className={`md:mb-8 mb-4 flex md:justify-start justify-center items-center font-bold text-[#CCCCCC] gap-16 h-[162px] md:h-auto md:bg-none bg-[url('/images/bldrc/hd-blindado-mobile.webp')] bg-cover bg-center bg-no-repeat`}
              >
                <Image
                  src={
                    isDark
                      ? "/images/bldrc/logo_blindado_2027.png"
                      : "/images/logo-o-resgate-dos-otimistas.png"
                  }
                  alt="Logotipo Resgate dos otimistas"
                  width={134}
                  height={72}
                  priority
                  className="object-contain select-none max-w-[134px] pointer-events-none"
                  style={{
                    maxWidth: "100%",
                    height: "auto",
                  }}
                />

                <span className="hidden md:block">
                  Dias 11, 12 e 13 de Janeiro de 2027
                </span>
              </div>
            )}

            <p className="md:hidden text-center text-[#CCCCCC] text-base font-bold mb-2 py-2">
              Dias 11, 12 e 13 de Janeiro de 2027
            </p>

            <div className="md:mt-20 md:text-left text-center">
              <div
                className={`text-2xl lg:text-5xl md:max-w-2xl w-full px-4 md:px-0 leading-none ${
                  isDark ? "text-[#f4f0e1]" : "text-[#07242c]"
                }`}
              >
                {titleRedLine || benefitsMapping[0].title}
              </div>
            </div>

            <div className="mb-4 sm:mb-8 sm:mt-6 mt-2 flex items-center justify-center md:justify-start md:text-left text-center md:max-w-[486px] max-w-full px-4 md:px-0">
              {redLine ? (
                <div className="w-full">{redLine}</div>
              ) : (
                <div className="w-full">{benefitsMapping[0].text}</div>
              )}
            </div>

            <form
              onSubmit={handleSubmit}
              id="cadastro"
              name={launch}
              className={`space-y-4 md:max-w-[486px] max-w-[420px] mx-auto md:mx-0 px-4 md:px-0`}
            >
              <div>
                <input
                  type="email"
                  id="form-field-email"
                  placeholder="Seu melhor e-mail"
                  className={`w-full px-4 py-3 bg-[#d2cabf] text-[#202a21] placeholder:text-[#202a21] font-mulish`}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 sm:flex hidden items-center pointer-events-none">
                  <Phone size={18} className="text-[#202a21]" />
                </div>

                <div className="flex">
                  <select
                    className={`py-3 sm:pl-10 pl-0 sm:pr-2 pr-1 bg-[#d2cabf] text-[#202a21] focus:ring-0 focus:outline-none font-mulish`}
                    value={ddi}
                    onChange={(e) => setDdi(e.target.value)}
                  >
                    <option value="+55">🇧🇷 +55</option>
                    <option value="+1">🇺🇸 +1</option>
                    <option value="+44">🇬🇧 +44</option>
                    <option value="+351">🇵🇹 +351</option>
                    <option value="+34">🇪🇸 +34</option>
                    <option value="+33">🇫🇷 +33</option>
                    <option value="+49">🇩🇪 +49</option>
                    <option value="+39">🇮🇹 +39</option>
                    <option value="+81">🇯🇵 +81</option>
                    <option value="+86">🇨🇳 +86</option>
                    <option value="+7">🇷🇺 +7</option>
                    <option value="+52">🇲🇽 +52</option>
                    <option value="+54">🇦🇷 +54</option>
                    <option value="+56">🇨🇱 +56</option>
                    <option value="+57">🇨🇴 +57</option>
                  </select>

                  <input
                    type="tel"
                    placeholder="Seu WhatsApp"
                    id="form-field-telefone"
                    className={`flex-1 sm:px-4 px-1 py-3 bg-[#d2cabf] text-[#202a21] focus:outline-none placeholder:text-[#202a21] font-mulish`}
                    value={whatsapp}
                    onChange={handleChange}
                    name="whatsapp"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#C0964B] text-[#FFF] font-bold font-battambang md:py-5 py-2 px-6 text-lg tracking-wide transition-all hover:brightness-110"
                disabled={isSubmitting}
              >
                <span>
                  {isSubmitting
                    ? "PROCESSANDO..."
                    : success
                    ? "SUCESSO! AGUARDE..."
                    : "Quero me Inscrever"}
                </span>
              </button>
            </form>
          </div>

          {isPicture && (
            <div className="w-full h-full -mt-14 md:mt-6">
              <Image
                src="/images/foto.png"
                alt="Picture"
                width={600}
                height={400}
              />
            </div>
          )}
        </div>
      </section>

      <section
        id="elton-section"
        className="flex flex-col items-center md:px-8 px-4 md:py-8 pt-8 justify-start overflow-hidden z-0 bg-[#BEFAFB] bg-top sm:bg-top bg-cover bg-no-repeat w-full h-full md:min-h-[1057px] font-battambang"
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

            <button
              type="button"
              onClick={handleClick}
              className="w-full bg-[#C0964B] text-[#FFF] font-bold font-battambang md:py-5 py-2 px-6 text-lg tracking-wide transition-all hover:brightness-110"
            >
              <span>Destravar Acesso</span>
            </button>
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

      <Footer />
    </div>
  );
}