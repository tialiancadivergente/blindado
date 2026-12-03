import { z } from "zod";

export const CAPTURE_LOOKUP_CONTEXT = { launch: "BLD", season: "JAN27" } as const;

export const captureLookupEmailSchema = z
  .string()
  .trim()
  .email("Informe um e-mail válido para continuar.");

export const captureLookupResponseSchema = z.object({
  email: captureLookupEmailSchema,
  capture_id: z.string().uuid(),
  requestId: z.string().trim().min(1).nullable(),
});

export type CaptureLookupResponse = z.infer<typeof captureLookupResponseSchema>;

export const CAPTURE_NOT_FOUND_MESSAGE =
  "Não encontramos um cadastro no 2027 Blindado com esse e-mail. Confira se usou o mesmo e-mail da inscrição e tente novamente.";

export const CAPTURE_LOOKUP_ERROR_MESSAGE =
  "Não foi possível verificar seu cadastro agora. Tente novamente em instantes.";
