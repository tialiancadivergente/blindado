"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { CustomRadio } from "@/app/components/custom-input";
import {
  isMultipleInputType,
  isOpenInputType,
} from "@/app/modules/lead-score/lead-score-input-type";
import type { QuizQuestion } from "@/app/modules/lead-score/lead-score.types";

interface ContainerQuestProps {
  isEmailStep: boolean;
  email: string;
  emailError: string | null;
  isLookingUpEmail: boolean;
  handleEmailChange: (value: string) => void;
  handleEmailContinue: () => void | Promise<void>;
  isFetchingQuestions: boolean;
  fetchError: string | null;
  fetchQuestions: () => void | Promise<void>;
  currentQuestionData: QuizQuestion | undefined;
  submitError: string | null;
  submitSuccess: boolean;
  totalQuestions: number;
  selectedSingleValue: string;
  selectedMultipleValue: string[];
  handleAnswer: (value: string) => void;
  handleMultipleAnswer: (value: string) => void;
  currentQuestion: number;
  handleBack: () => void;
  handleNext: () => void | Promise<void>;
  isCurrentQuestionAnswered: boolean;
  isSubmittingAnswers: boolean;
}

export default function ContainerQuest({
  isEmailStep,
  email,
  emailError,
  isLookingUpEmail,
  handleEmailChange,
  handleEmailContinue,
  isFetchingQuestions,
  fetchError,
  fetchQuestions,
  currentQuestionData,
  submitError,
  submitSuccess,
  totalQuestions,
  selectedSingleValue,
  selectedMultipleValue,
  handleAnswer,
  handleMultipleAnswer,
  currentQuestion,
  handleBack,
  handleNext,
  isCurrentQuestionAnswered,
  isSubmittingAnswers,
}: ContainerQuestProps) {
  const progress = totalQuestions
    ? ((isEmailStep ? 1 : currentQuestion + 2) / (totalQuestions + 1)) * 100
    : 0;
  const isLastQuestion = currentQuestion === totalQuestions - 1;

  return (
    <div>
      <section
        className={`relative flex items-center justify-center overflow-hidden h-full `}
      >
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-[#000000] via-[#0a3a4a] to-[#000000] opacity-100"></div>
          <Image
            src="/images/bldrc/2026-Blindado-V1-TYP-Slice 01.webp"
            alt="Background Blindado"
            fill
            priority
            className="object-cover object-center"
            style={{ opacity: 0.3 }}
          />
        </div>

        <div className="container mx-auto relative h-full px-4">
          <div className="flex flex-col items-center justify-center text-center py-8">
            <div className="w-full max-w-4xl mx-auto">
              <div className="mb-6 md:mb-8 flex justify-center">
                <Image
                  src="/images/bldrc/logo_blindado_2027.png"
                  alt="Logotipo Resgate dos otimistas"
                  width={
                    typeof window !== "undefined" && window.innerWidth > 768
                      ? 320
                      : 160
                  }
                  height={
                    typeof window !== "undefined" && window.innerWidth > 768
                      ? 172
                      : 86
                  }
                  priority
                  className="object-contain select-none pointer-events-none md:max-w-[320px] max-w-[160px]"
                />
              </div>

              {!submitSuccess && (
                <>
                  <h1
                    className={`text-2xl md:text-5xl text-white -mt-4 mb-1 md:mb-2 text-center font-battambang`}
                  >
                    FALTA APENAS UM PASSO
                  </h1>
                  <h2
                    className={`text-2xl md:text-5xl text-white mb-4 md:mb-7 text-center font-battambang`}
                  >
                    PARA GARANTIR SUA VAGA!
                  </h2>

                  <p
                    className="text-white text-base mb-5 md:mb-7 text-center font-battambang"
                  >
                    Para concluir sua inscrição, responda:
                  </p>
                </>
              )}

              <div className="w-full max-w-2xl mx-auto">
                <div className="bg-zinc-900 rounded-lg border border-white p-4 md:p-7 mb-6 md:mb-8 ">
                  {submitSuccess && (
                    <div role="status" className="py-6 md:py-8 text-center text-white">
                      <h1 className="text-2xl md:text-3xl font-medium mb-4">
                        Muito obrigado!
                      </h1>
                      <p className="text-base md:text-lg leading-relaxed" style={{ fontFamily: '"Roboto", Sans-serif' }}>
                        Recebemos sua resposta e vamos analisar para entregar um conteúdo memorável para você.
                      </p>
                    </div>
                  )}

                  {!submitSuccess && isEmailStep && (
                    <form
                      noValidate
                      aria-busy={isLookingUpEmail}
                      onSubmit={(event) => {
                        event.preventDefault();
                        void handleEmailContinue();
                      }}
                    >
                      <div className="mb-4">
                        <div className="w-full bg-white/20 rounded-full h-2">
                          <div
                            className="bg-teal-500 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>

                      <label
                        htmlFor="bld-rpc-email"
                        className="block text-white text-base md:text-lg font-medium mb-4 md:mb-5 md:text-left text-center"
                        style={{ color: "#fff", fontFamily: '"Roboto", Sans-serif' }}
                      >
                        Qual o e-mail cadastrado no 2027 Blindado?
                      </label>
                      <input
                        id="bld-rpc-email"
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        autoCapitalize="none"
                        spellCheck={false}
                        required
                        disabled={isLookingUpEmail}
                        value={email}
                        onChange={(event) => handleEmailChange(event.target.value)}
                        aria-invalid={Boolean(emailError)}
                        aria-describedby={emailError ? "bld-rpc-email-error" : undefined}
                        placeholder="Digite seu e-mail"
                        className="w-full px-4 py-3 rounded-lg border border-white bg-transparent text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        style={{ fontFamily: '"Roboto", Sans-serif' }}
                      />
                      {emailError && (
                        <p id="bld-rpc-email-error" role="alert" className="text-red-300 text-sm mt-3 text-left">
                          {emailError}
                        </p>
                      )}
                      <Button
                        type="submit"
                        disabled={isLookingUpEmail}
                        className="w-full mt-5 md:mt-7 bg-teal-600 hover:bg-teal-700 text-white py-3 md:py-5 text-sm md:text-base"
                        style={{ fontFamily: '"Roboto", Sans-serif' }}
                      >
                        {isLookingUpEmail ? "VERIFICANDO..." : emailError ? "TENTAR NOVAMENTE" : "PRÓXIMA"}
                      </Button>
                    </form>
                  )}

                  {!submitSuccess && !isEmailStep && isFetchingQuestions && (
                    <div className="text-white text-center py-8">
                      Carregando perguntas...
                    </div>
                  )}

                  {!submitSuccess && !isEmailStep && !isFetchingQuestions && fetchError && (
                    <div className="text-center py-4">
                      <p className="text-red-300 mb-4">{fetchError}</p>
                      <Button
                        onClick={fetchQuestions}
                        className="bg-teal-600 hover:bg-teal-700 text-white"
                      >
                        TENTAR NOVAMENTE
                      </Button>
                    </div>
                  )}

                  {!submitSuccess && !isEmailStep && !isFetchingQuestions && !fetchError && currentQuestionData && (
                    <>
                      {submitError && (
                        <p className="text-red-300 text-sm mb-3 text-left">
                          {submitError}
                        </p>
                      )}

                      <div className="mb-4">
                        <div className="w-full bg-white/20 rounded-full h-2">
                          <div
                            className="bg-teal-500 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>

                      <h3
                        className="text-white text-base md:text-lg font-medium mb-4 md:mb-5 md:text-left text-center"
                        style={{
                          color: "#fff",
                          fontFamily: '"Roboto", Sans-serif',
                        }}
                      >
                        {currentQuestionData.question}
                      </h3>

                      {isOpenInputType(currentQuestionData.inputType) ? (
                        <input
                          type="text"
                          value={selectedSingleValue}
                          onChange={(e) => handleAnswer(e.target.value)}
                          placeholder="Digite sua resposta aqui..."
                          className="w-full px-4 py-3 rounded-lg border border-white bg-transparent text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                          style={{ fontFamily: '"Roboto", Sans-serif' }}
                        />
                      ) : isMultipleInputType(currentQuestionData.inputType) ? (
                        <div className="space-y-2">
                          {currentQuestionData.options.map((option) => {
                            const checked = selectedMultipleValue.includes(
                              option.value
                            );
                            return (
                              <button
                                key={option.value}
                                type="button"
                                onClick={() => handleMultipleAnswer(option.value)}
                                className="w-full text-left flex items-center gap-2 text-white"
                              >
                                <span
                                  className={`h-4 w-4 border border-white rounded-sm inline-flex items-center justify-center ${checked ? "bg-white" : "bg-transparent"
                                    }`}
                                >
                                  {checked && (
                                    <span className="h-2 w-2 bg-teal-700 rounded-sm" />
                                  )}
                                </span>
                                <span>{option.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <CustomRadio
                          style={{ fontFamily: '"Roboto", Sans-serif' }}
                          options={currentQuestionData.options}
                          value={selectedSingleValue}
                          onChange={handleAnswer}
                        />
                      )}

                      <div className="grid grid-cols-2 gap-3 md:gap-5 mt-5 md:mt-7">
                        <Button
                          variant="outline"
                          onClick={handleBack}
                          className="bg-transparent border-gray-700 text-white hover:bg-gray-800 py-3 md:py-5 text-sm md:text-base"
                          style={{ fontFamily: '"Roboto", Sans-serif' }}
                        >
                          VOLTAR
                        </Button>
                        <Button
                          onClick={handleNext}
                          disabled={!isCurrentQuestionAnswered || isSubmittingAnswers}
                          className="bg-teal-600 hover:bg-teal-700 text-white py-3 md:py-5 text-sm md:text-base"
                          style={{ fontFamily: '"Roboto", Sans-serif' }}
                        >
                          {isLastQuestion
                            ? isSubmittingAnswers
                              ? "ENVIANDO..."
                              : "ENVIAR"
                            : "PROXIMA"}
                        </Button>
                      </div>
                    </>
                  )}
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
      <footer className="w-full bg-black h-[150px] flex items-center justify-center">
        <p
          className="text-gray-400 text-sm md:text-base text-center"
          style={{ color: "#fff", fontFamily: '"Roboto", Sans-serif' }}
        >
          © 2023. All rights reserved. Politica de Privacidade.
        </p>
      </footer>
    </div>
  );
}
