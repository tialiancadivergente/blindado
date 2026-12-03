# Lead Tracking

## Tracking da V6 — correção de DDI e contatos

O fluxo V6 usa `lib/tracking/v6-lead-tracking.ts`. O telefone vem completo do
formulário: remove-se somente a formatação antes do SHA-256, sem acrescentar DDI.
O e-mail recebe trim e lowercase antes do SHA-256. Falhas de Web Crypto deixam os
hashes nulos, sem interromper o cadastro e sem fallback para contatos abertos.

O cadastro publica `lead_registered_v6` depois do sucesso da API e da gravação do
contato local. O quiz mantém `leadscore`, `answers`, `totalScore` e `faixa`.
Ambos enviam `tracking_version: "v6"`, `meta_pixel_id: "1420692253182696"`,
`email_sha256`, `phone_sha256` e `meta_user_data: { em, ph }`. Na V6, os eventos não
incluem `email` ou `phone`. O bootstrap do GTM também recebe esse contexto antes
de `gtm.js`, recuperando os hashes pelo requestId quando a página é o quiz.

O contato local tem a marca `trackingVersion: "v6"`, para preservar os outros
formulários que usam o quiz compartilhado. O payload operacional da API, inclusive
`raw_payload.gtmData`, permanece com o contrato anterior; ele não é espalhado no
dataLayer da V6. O redirecionamento espera `eventCallback` do GTM por até 1500 ms.

### Etapa externa obrigatória antes de considerar a correção concluída

**As tags publicadas do GTM não são gerenciadas por este repositório. Publicar
somente o aplicativo não corrige os envios atuais do Pixel nem do servidor.**

A leitura do JavaScript público de `GTM-KDPHP732` em 02/12/2026 identificou:

- Macro de telefone que lê `#form-field-telefone` e acrescenta `55` para números
  com 10 ou 11 dígitos. Outra macro acrescenta `+55` e pode publicar
  `telefone_encontrado` com telefone aberto.
- Correspondência por cookies `TrackAbleFBPh` e `TrackAbleEmail`.
- Pixel inicializado pela tag PageView (245), sem `em` na lista de matching.
  O template reutiliza essa inicialização nos demais eventos.
- Tags de transporte que usam `user_data.email_address` com e-mail de cookie ou
  do formulário; o Lead usa a tag 259. Lead do Pixel: tag 260.

Aplicar em um workspace do contêiner web, com escopo `tracking_version = v6`:

1. Criar Data Layer Variables, versão 2: `DLV - tracking_version`,
   `DLV - email_sha256`, `DLV - phone_sha256`. Seus caminhos são, respectivamente,
   `tracking_version`, `email_sha256` e `phone_sha256`.
2. Nos emissores Meta, usar esses hashes para `em` e `ph` na V6. Não ler os campos
   do formulário nem os cookies antigos para contatos da V6; não acrescentar DDI
   nem aplicar um segundo SHA-256. Manter as fontes anteriores nas demais versões.
3. Incluir `em` também no matching da PageView. No cadastro V6, enquanto os hashes
   estão nulos, inicializar o Pixel com matching vazio, sem dados geográficos ou
   de contatos antigos. No quiz V6, usar os hashes já disponíveis no bootstrap,
   preservando os demais identificadores atuais. Isso evita inicializar o Pixel
   com telefone incorreto e depois tentar substituir um contexto não vazio.
4. Criar um acionador `lead_registered_v6` para as tags existentes de Lead no
   navegador e de transporte para o servidor. Excluir a V6 do acionador antigo
   `gtm.formSubmit` dessas tags. Não manter os dois acionadores ativos para a V6.
   Preservar a variável de event_id compartilhada entre navegador e servidor.
5. Na tag Meta Lead, sequenciar `tracking/gtm/v6-matching-setup.html` como setup
   antes do disparo. Esse código preenche o contexto de matching vazio usando
   somente os hashes e os identificadores existentes; não dispara outro Lead.
   Validar no Preview que o Pixel base já inicializou antes dessa sequência.
6. Manter os acionadores e limiares de P0LS a P90LS e faixas. Alterar somente as
   fontes de matching. Desativar a coleta e os escritores legados de contatos
   para V6, inclusive o evento `telefone_encontrado` com valor aberto.
7. Remover e-mail/telefone abertos dos parâmetros GA4 da V6, incluindo
   `user_data.email_address`. Se a implementação usa GA4 como transporte ao GTM
   servidor, encaminhar os hashes em campos específicos para a Meta e removê-los
   antes da tag de destino GA4. Não mapear contatos ou hashes para parâmetros
   comuns ou propriedades de usuário do GA4.

No contêiner servidor, mapear `email_sha256` e `phone_sha256` (ou seus campos de
transporte) para `user_data.em` e `user_data.ph` da CAPI, sem rehash e sem prefixo
fixo. Preservar event_id, fbp/fbc, geografia e external_id. A configuração desse
contêiner e o processamento da API externa precisam ser inspecionados em seus
ambientes; não é possível validar suas transformações pelo código deste repo.

Validar conjuntamente aplicativo e tags no Preview com +1 e +55, comparando os
hashes de `12025550160` e `5531999990000`, e confirmando `em` no Lead, score e
faixas. Conferir ausência de contatos abertos no dataLayer e nos envios GA4,
deduplicação do Lead, cascata de score, grupo, tag 121422 e UTMs. Publicar de forma
coordenada; uma atualização só do aplicativo deixa as tags antigas em operação.

Verificação local: `npm run test:tracking`.

Este projeto inclui um utilitário para replicar o script de tracking de leads (coleta de UTMs, cookies e dados de navegação) de forma reutilizável em React/Next.js.

## Estrutura

- `lib/tracking/leadTracking.ts`: funções puras para montar parâmetros, enviar o evento ao webhook e publicar o resultado no `dataLayer`.
- `app/hooks/useLeadTracking.ts`: hook que injeta o utilitário em componentes client-side, reaproveitando o IP capturado pelo hook existente `useUserIP`.
- `lib/config/tracking.ts`: valores padrão (com suporte a variáveis `NEXT_PUBLIC_*`) para URL, evento e GA4.

## Uso Básico

```tsx
import useLeadTracking from "@/app/hooks/useLeadTracking";
import { TRACKING_EVENT_ID } from "@/lib/config/tracking";

const { trackLead } = useLeadTracking({ eventId: TRACKING_EVENT_ID });

const handleSubmit = async () => {
  // ... lógica de submissão

  void trackLead({
    leadEmail: email,
    leadPhone: phone,
    extraParams: { source: "landing-v1" },
  });
};
```

O hook cuida de:

- Combinar UTMs, cookies (`_ga`, `_fbp`, `_gcl_*`, `ttclid`, etc.) e dados de navegação
- Reaproveitar o IP obtido em `/api/get-ip`
- Publicar o resultado no `dataLayer` (`event: "web_tracking_response"`)
- Fazer fallback com `Image()` caso o `fetch` falhe

## Customização

Passe valores específicos ao hook ou diretamente a `sendLeadTracking`:

- `baseUrl`: altera o endpoint (padrão: `https://webhooks.o-meu-gps.com/webhook/lead`)
- `eventName`: nome do evento (padrão: `lead`)
- `eventId`: ID único do evento (opcional)
- `gaPropertyId`: ID GA4 utilizado para derivar o cookie `_ga_<ID>`
- `defaultExtraParams`: pares chave/valor adicionados em toda chamada `trackLead`

Para ambientes, defina as variáveis:

```
NEXT_PUBLIC_TRACKING_BASE_URL
NEXT_PUBLIC_TRACKING_EVENT_NAME
NEXT_PUBLIC_TRACKING_EVENT_ID
NEXT_PUBLIC_TRACKING_GA_ID
NEXT_PUBLIC_TRACKING_SECONDARY_WEBHOOK
NEXT_PUBLIC_TRACKING_LEADSCORE_SUMMARY_WEBHOOK
NEXT_PUBLIC_TRACKING_LEADSCORE_RESPONSES_WEBHOOK
NEXT_PUBLIC_TRACKING_LEADSCORE_EVENT_NAME
NEXT_PUBLIC_TRACKING_LEADSCORE_EVENT_ID
NEXT_PUBLIC_TRACKING_PAGEVIEW_WEBHOOK
NEXT_PUBLIC_TRACKING_PAGEVIEW_EVENT_NAME
NEXT_PUBLIC_TRACKING_PAGEVIEW_EVENT_ID
NEXT_PUBLIC_TRACKING_PAGEVIEW_DELAYED_WEBHOOK
```

## Uso direto (sem hook)

```ts
import { sendLeadTracking } from "@/lib/tracking/leadTracking";

await sendLeadTracking(
  { eventName: "lead", eventId: "form-xpto" },
  { leadEmail: email, extraParams: { stage: "quiz" } },
);
```

Nesse cenário, lembre-se de passar `ipAddress` caso já tenha o valor em mãos.

## LeadScore (Quiz)

O arquivo `lib/tracking/leadScoreTracking.ts` replica o snippet antigo do LeadScore:

- Captura cookies `_ga` e `_ga_<property>`
- Envia respostas `pergunta01` … `pergunta10`, `resultado_v2`, `pontuacao_v2`
- Usa fallback com `Image()` em caso de falha

No fluxo do quiz (`app/quiz/[form]/page.tsx`), ao completar o formulário chamamos:

```ts
await sendLeadScoreTracking({
  baseUrl: TRACKING_LEADSCORE_RESPONSES_WEBHOOK,
  gaPropertyId: TRACKING_GA_PROPERTY_ID,
  answers: leadScoreAnswers,
  resultadoV2: faixaV2,
  pontuacaoV2: Math.round(totalScoreV2),
});
```

No quiz, enviados dois webhooks sequenciais antes do proxy:

1. `TRACKING_LEADSCORE_SUMMARY_WEBHOOK` (via `sendLeadTracking`), incluindo UTMs, cookies e dados agregados (faixa, pontuação, launch etc.).
2. `TRACKING_LEADSCORE_RESPONSES_WEBHOOK` (via `sendLeadScoreTracking`), com as respostas das dez perguntas e o resumo (`resultado_v2`, `pontuacao_v2`).

As respostas são montadas dinamicamente a partir das perguntas exibidas ao usuário, mantendo os payloads esperados pelo n8n.

## Page View

Em `components/hero-section.tsx` disparamos, no carregamento do componente, um evento `page_view` reaproveitando `sendLeadTracking`:

```ts
await sendLeadTracking(
  {
    baseUrl: TRACKING_PAGEVIEW_WEBHOOK,
    eventName: TRACKING_PAGEVIEW_EVENT_NAME,
    eventId,
    gaPropertyId: TRACKING_GA_PROPERTY_ID,
  },
  {
    ipAddress: userIp ?? null,
    extraParams: {
      launch,
      temperature: temperatura ?? undefined,
      tipo: tipo ?? undefined,
      version: versao ?? undefined,
    },
  },
);
```

Além do disparo imediato, agendamos outro hit para 1,5s depois (usando `TRACKING_PAGEVIEW_DELAYED_WEBHOOK`) para garantir que cookies como `_gcl_*` estejam disponíveis antes de enviar ao n8n.


