"use client";

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { formatRequestErrorMessage } from "@/app/modules/format-request-error-message";
import {
  isMultipleInputType,
} from "@/app/modules/lead-score/lead-score-input-type";
import {
  buildLeadScoreAnswerItems,
  readQuestTesteUrlContext,
} from "@/app/modules/lead-score/lead-score-transformers";
import {
  calculateTotalScore,
  formatAnswersForTracking,
  resolveFaixaByTotalScore,
} from "@/app/modules/lead-score/lead-score-tracking-helpers";
import type { AnswerValue } from "@/app/modules/lead-score/lead-score.types";
import { useGetLeadScoreQuestions } from "@/app/modules/lead-score/hook/use-get-lead-score-questions";
import { useCreateLeadScoreStart } from "@/app/modules/lead-score/hook/use-create-lead-score-start";
import { DEFAULT_QUEST_FORM_VERSION_ID } from "@/lib/config/quest-config";
import ContainerQuest from "./container";
import TagManager from "react-gtm-module";
import { lookupLeadCapture } from "@/app/modules/lead-capture/lead-capture.service";
import {
  CAPTURE_LOOKUP_ERROR_MESSAGE,
  CAPTURE_NOT_FOUND_MESSAGE,
  captureLookupEmailSchema,
} from "@/app/modules/lead-capture/capture-lookup.model";

function BldRpcPageContent() {
  const [answers, setAnswers] = useState<Record<string, AnswerValue>>({});
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [formVersionId, setFormVersionId] = useState<string>("");
  const [leadRegistrationRequestId, setLeadRegistrationRequestId] = useState("");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string | null>(null);
  const [isEmailConfirmed, setIsEmailConfirmed] = useState(false);
  const [isLookingUpEmail, setIsLookingUpEmail] = useState(false);
  const lookupInFlight = useRef(false);
  const verifiedEmail = useRef<string | null>(null);

  const mutationCreateLeadScoreStart = useCreateLeadScoreStart();

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const { formVersionId } =
      readQuestTesteUrlContext(
        window.location.search,
        DEFAULT_QUEST_FORM_VERSION_ID
      );

    setFormVersionId(formVersionId);
  }, []);

  const {
    data: questions = [],
    isPending: isQuestionsPending,
    isFetching: isQuestionsFetching,
    error: questionsError,
    refetch: refetchQuestions,
    dataUpdatedAt: questionsDataUpdatedAt,
  } = useGetLeadScoreQuestions(isEmailConfirmed ? formVersionId : "");

  const isFetchingQuestions =
    !formVersionId || isQuestionsPending || isQuestionsFetching;
  const isSubmittingAnswers = mutationCreateLeadScoreStart.isPending;
  const fetchError = useMemo(() => {
    if (!questionsError) {
      return null;
    }

    return formatRequestErrorMessage(questionsError);
  }, [questionsError]);

  useEffect(() => {
    if (!questionsDataUpdatedAt || submitSuccess) {
      return;
    }

    setAnswers({});
    setCurrentQuestion(0);
    setSubmitError(null);
    setSubmitSuccess(false);
  }, [questionsDataUpdatedAt, submitSuccess]);

  const fetchQuestions = useCallback(async () => {
    await refetchQuestions();
  }, [refetchQuestions]);

  const currentQuestionData = questions[currentQuestion];
  const selectedValue = currentQuestionData
    ? answers[currentQuestionData.id]
    : "";
  const selectedSingleValue =
    typeof selectedValue === "string" ? selectedValue : "";
  const selectedMultipleValue = Array.isArray(selectedValue)
    ? selectedValue
    : [];

  const isCurrentQuestionAnswered = useMemo(() => {
    if (!currentQuestionData) {
      return false;
    }

    if (!currentQuestionData.required) {
      return true;
    }

    if (isMultipleInputType(currentQuestionData.inputType)) {
      return selectedMultipleValue.length > 0;
    }

    return selectedSingleValue.trim().length > 0;
  }, [
    currentQuestionData,
    selectedMultipleValue.length,
    selectedSingleValue,
  ]);

  const handleAnswer = (value: string) => {
    if (!currentQuestionData) {
      return;
    }

    setAnswers((previous) => ({
      ...previous,
      [currentQuestionData.id]: value,
    }));
  };

  const handleMultipleAnswer = (value: string) => {
    if (!currentQuestionData) {
      return;
    }

    setAnswers((previous) => {
      const previousValue = previous[currentQuestionData.id];
      const selectedItems = Array.isArray(previousValue) ? previousValue : [];
      const exists = selectedItems.includes(value);
      const nextItems = exists
        ? selectedItems.filter((item) => item !== value)
        : [...selectedItems, value];

      return {
        ...previous,
        [currentQuestionData.id]: nextItems,
      };
    });
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((previous) => previous - 1);
    } else {
      setIsEmailConfirmed(false);
    }
  };

  const handleEmailChange = (value: string) => {
    if (lookupInFlight.current) return;
    setEmail(value);
    setEmailError(null);
    setLeadRegistrationRequestId("");
  };

  const handleEmailContinue = async () => {
    if (lookupInFlight.current) return;

    const result = captureLookupEmailSchema.safeParse(email);
    if (!result.success) {
      setEmailError(result.error.issues[0].message);
      return;
    }

    setEmail(result.data);
    setEmailError(null);
    setLeadRegistrationRequestId("");
    lookupInFlight.current = true;
    setIsLookingUpEmail(true);

    try {
      const capture = await lookupLeadCapture(result.data);
      if (verifiedEmail.current !== capture.email.toLowerCase()) {
        setAnswers({});
        setCurrentQuestion(0);
      }
      verifiedEmail.current = capture.email.toLowerCase();
      setEmail(capture.email);
      // A found capture may legitimately have no requestId; never reuse an ID from the URL.
      setLeadRegistrationRequestId(capture.requestId ?? "");
      setSubmitError(null);
      setSubmitSuccess(false);
      setIsEmailConfirmed(true);
    } catch (error) {
      setEmailError(error instanceof Error && error.message === CAPTURE_NOT_FOUND_MESSAGE
        ? CAPTURE_NOT_FOUND_MESSAGE
        : CAPTURE_LOOKUP_ERROR_MESSAGE);
    } finally {
      lookupInFlight.current = false;
      setIsLookingUpEmail(false);
    }
  };

  const submitLeadScore = async () => {
    const totalScore = calculateTotalScore(questions, answers);
    const faixa = resolveFaixaByTotalScore(totalScore);
    const formattedAnswers = formatAnswersForTracking(questions, answers);

    const gtmData = {
      answers: formattedAnswers,
      totalScore,
      faixa,
    };
    // The API requires a lead association; visitors without one can still finish.
    if (leadRegistrationRequestId) {
      const payload = {
        lead_registration_request_id: leadRegistrationRequestId,
        form_version_id: formVersionId,
        submitted_at: new Date().toISOString(),
        answers: buildLeadScoreAnswerItems(questions, answers),
        raw_payload: {
          source: "frontend",
          step: "quiz",
          email,
          gtmData,
        },
      };

      await mutationCreateLeadScoreStart.mutateAsync(payload);
    }

    if (TagManager.dataLayer) {
      TagManager.dataLayer({
        dataLayer: {
          event: "leadscore",
          ...gtmData
        },
      });
    }
  };

  const handleNext = async () => {
    if (submitSuccess || isSubmittingAnswers || !isEmailConfirmed || !currentQuestionData) {
      return;
    }

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((previous) => previous + 1);
      return;
    }

    try {
      setSubmitError(null);
      setSubmitSuccess(false);
      await submitLeadScore();
      setSubmitSuccess(true);
    } catch (error) {
      console.error("Erro ao enviar respostas do quiz:", error);
      setSubmitError(formatRequestErrorMessage(error));
    }
  };

  return (
    <ContainerQuest
      isEmailStep={!isEmailConfirmed}
      email={email}
      emailError={emailError}
      isLookingUpEmail={isLookingUpEmail}
      handleEmailChange={handleEmailChange}
      handleEmailContinue={handleEmailContinue}
      isFetchingQuestions={isFetchingQuestions}
      fetchError={fetchError}
      fetchQuestions={fetchQuestions}
      currentQuestionData={currentQuestionData}
      submitError={submitError}
      submitSuccess={submitSuccess}
      totalQuestions={questions.length}
      selectedSingleValue={selectedSingleValue}
      selectedMultipleValue={selectedMultipleValue}
      handleAnswer={handleAnswer}
      handleMultipleAnswer={handleMultipleAnswer}
      currentQuestion={currentQuestion}
      handleBack={handleBack}
      handleNext={handleNext}
      isCurrentQuestionAnswered={isCurrentQuestionAnswered}
      isSubmittingAnswers={isSubmittingAnswers}
    />
  );
}

export default function BldRpcPage() {
  return (
    <Suspense fallback={null}>
      <BldRpcPageContent />
    </Suspense>
  );
}
