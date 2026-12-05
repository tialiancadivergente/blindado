# Lead Tracking

## Contrato de tracking dos formulários Blindado

As versões v5, v6 e v7 usam `lib/tracking/lead-meta-tracking.ts`. O telefone já
inclui o DDI escolhido no formulário: somente a formatação é removida antes do
SHA-256. O e-mail recebe trim e lowercase antes do SHA-256. Se Web Crypto falhar,
os hashes ficam nulos, sem fallback para contatos abertos ou cookies antigos.

O cadastro confirmado pela API e salvo localmente publica **`lead_registered`**.
Esse nome substitui `lead_registered_v6`; não são publicados dois eventos de
cadastro. O quiz mantém **`leadscore`**, `answers`, `totalScore` e `faixa`, agora
com hashes também para contatos antigos que não tinham a marca de versão.

| Campo | Contrato |
| --- | --- |
| `tracking_schema` | `lead-v1`; usar este campo para selecionar as tags novas |
| `tracking_version` | `v5`, `v6`, `v7` ou `legacy` para contatos antigos sem versão |
| `meta_pixel_id` | `1420692253182696`; confirmar o destino no workspace antes de publicar |
| `email_sha256` / `phone_sha256` | SHA-256 hexadecimal em lowercase, ou `null` |
| `meta_user_data.em` / `meta_user_data.ph` | Os mesmos hashes; não aplicar outro SHA-256 |
| `event_id` | `lead_registered:<requestId>` ou `leadscore:<requestId>`; estável em novas tentativas |
| `page_location` / `event_source_url` | URL da página onde o evento ocorre, incluindo caminho e query |
| `page_path` / `page_hostname` / `page_referrer` | Caminho, domínio e URL de referência, em campos separados |
| `landing_page` | URL original do cadastro, preservada no quiz |
| `page_version` / `page_headline` | Variante da página de origem; identifica a headline sem alterar seu texto |
| `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `utm_id` | Valor recebido, ou `null` quando ausente; sem fallback para `other` |
| `utms` | Objeto com as UTMs recebidas; preservado por cadastro no armazenamento local |

As URLs destinadas ao tracking retiram os parâmetros de contato `email`, `phone`,
`telefone` e `whatsapp`, inclusive de links antigos. A query de navegação do quiz
continua usando requestId e temperatura, sem acrescentar os contatos ou as UTMs.
A URL de entrada e a campanha ficam vinculadas ao requestId por até 30 minutos.
No quiz, a URL do evento é a URL do quiz; `landing_page` mantém a URL do cadastro.

`lead-tracking-bootstrap.ts` prepara esse contexto **antes de `gtm.js`**. No
cadastro, os hashes começam nulos; no quiz, são recuperados do contato daquele
requestId. O bootstrap não consulta cookies legados de matching. A seleção dos
contêineres por subdomínio/temperatura foi preservada, com leitura da temperatura
pela query no quiz e proteção contra inicializar o mesmo contêiner duas vezes.

O payload operacional da API, inclusive `raw_payload.gtmData` do quiz, continua
com o contrato anterior. Esses dados não são espalhados no dataLayer. O aplicativo
aguarda as tags por até 1500 ms antes de redirecionar; bloqueadores não impedem
a navegação. Os textos das headlines não foram alterados.

## Publicação externa necessária

**As configurações publicadas do GTM web, gateway e GTM servidor não são
gerenciadas por este repositório e não foram alteradas nesta implementação.
Publicar somente o aplicativo não elimina as transformações antigas nesses
ambientes. Coordenar a migração do evento de cadastro com as tags.**

### GTM web — encaminhar ao responsável pelo contêiner

1. Confirmar o contêiner carregado em cada uma das nove URLs, incluindo a ida ao
   quiz. A seleção atual usa `GTM-PT8FKTDN` como padrão, `GTM-KDPHP732` para
   temperaturas `o`/`org`, e contêineres próprios para `mt`, `gg` e `tt`.
   Aplicar a mudança em todos os contêineres que realmente atendem essas páginas.
   Não presumir que editar somente `GTM-KDPHP732` cobre todo o tráfego.
2. Criar Data Layer Variables, versão 2, usando o prefixo `DLV - ` e o caminho
   exato dos campos da tabela acima. O snippet de setup precisa de
   `DLV - tracking_schema`, `DLV - meta_pixel_id`, `DLV - email_sha256` e
   `DLV - phone_sha256`.
3. Selecionar as novas fontes por **`tracking_schema = lead-v1`**, cobrindo v5,
   v6, v7 e o quiz migrado. Mapear os hashes diretamente para `em` e `ph` em
   todos os eventos Meta. Não ler `#form-field-telefone`, nem acrescentar
   `55`/`+55`, nem usar `TrackAbleFBPh` ou `TrackAbleEmail` nesse escopo.
   Desativar também os escritores/coletas legados, inclusive
   `telefone_encontrado` com contato aberto. Conferir a coleta automática do
   Pixel para que ela não sobreponha as novas fontes com o número nacional.
4. No PageView inicial do cadastro, inicializar o Pixel com matching vazio
   enquanto os hashes são nulos, sem contatos ou geografia de uma sessão antiga.
   No quiz, incluir `em` e `ph` já disponíveis no bootstrap. Não criar contatos
   fictícios para PageViews que acontecem antes do preenchimento do formulário.
5. Criar um acionador **`lead_registered`** com a condição de schema acima para
   as tags de Meta Lead e transporte ao servidor. Excluir esse mesmo escopo do
   acionador antigo `gtm.formSubmit` e substituir `lead_registered_v6`.
   Um cadastro confirmado deve gerar apenas um Lead por canal.
6. Usar `tracking/gtm/lead-matching-setup.html` como setup antes da tag Meta Lead,
   validando que o Pixel base já inicializou. Ele fornece os hashes ao contexto
   de matching vazio e não emite conversão. Conferir no Preview se o template do
   Pixel publicado aceita esse preenchimento após a inicialização vazia; se ele
   mantiver matching antigo, ajustar o próprio template antes de publicar.
7. Usar **`DLV - event_id`** tanto no `eventID` do Pixel quanto no transporte
   ao servidor. Manter nomes correspondentes: `lead_registered` no dataLayer
   dispara `Lead` na Meta. Manter as regras atuais de score, faixas e P0LS a
   P90LS. Eventos derivados precisam de IDs próprios, por exemplo
   `leadscore:<requestId>:P50LS`, compartilhados entre navegador e servidor.
8. Corrigir qualquer sobrescrita de URL pelo domínio: usar `page_location` como
   URL completa no transporte e conferir o `dl` real no request do Pixel.
   `page_hostname` é somente o domínio e não substitui a URL do evento.
   Encaminhar as UTMs pelos campos próprios, sem trocar valores válidos por
   `other`. Conferir a conversão personalizada com o caminho recebido em `dl`.
9. Não enviar contatos ou hashes como parâmetros comuns/propriedades de usuário
   do GA4. Se o transporte até o servidor usa GA4, encaminhar os hashes em campos
   exclusivos para a Meta e removê-los antes da tag de destino GA4. Eliminar o
   fallback legado de `user_data.email_address` nesse fluxo.

Referência histórica: a inspeção registrada em 02/12/2026 encontrou macros que
acrescentavam `55`/`+55`, cookies antigos e inicialização do Pixel sem `em` em
`GTM-KDPHP732`. Os números de tags então registrados eram PageView 245,
transporte Lead 259 e Pixel Lead 260. **Reconfirmar esses IDs e configurações no
workspace atual**; não representam uma inspeção da versão publicada hoje.

### Gateway — encaminhar ao responsável

- Inspecionar o payload recebido e o payload enviado à Meta para o mesmo
  `event_id`. Identificar se o gateway encaminha os eventos do Pixel, os do GTM
  servidor ou ambos, evitando um terceiro envio independente de Lead.
- Preservar `email_sha256` e `phone_sha256` do transporte e encaminhá-los como
  `user_data.em` e `user_data.ph`, no formato aceito pela integração. Marcar
  valores como já tratados quando o template tiver essa opção: sem prefixo
  fixo, sem inferência de país pelo tamanho e sem aplicar SHA-256 outra vez.
- Se o gateway normaliza um telefone operacional aberto em outro fluxo, exigir
  o DDI explícito da origem. Números nacionais sem DDI não autorizam inferir `55`.
- Preservar `event_id`, nome Meta do evento, `event_source_url`, `fbp`, `fbc`,
  user agent e demais identificadores válidos. Não substituir a URL pelo domínio.
- Confirmar que os eventos desse contrato não são enriquecidos com contatos
  antigos de cookies, DOM ou `raw_payload.gtmData` da API operacional.
- Entregar um exemplo de entrada e saída para +1 e +55 que permita comparar os
  hashes, a URL e o ID sem expor o contato de um lead real.

### GTM servidor — encaminhar ao responsável

| Origem do transporte | Destino Meta/CAPI | Transformação |
| --- | --- | --- |
| `email_sha256` | `user_data.em` | Preservar o hash; adequar somente string/lista ao template |
| `phone_sha256` | `user_data.ph` | Preservar o hash; sem `55` e sem segundo SHA-256 |
| `event_id` | `event_id` | Mesmo ID usado no Pixel |
| Evento de cadastro confirmado | `event_name = Lead` | Mesmo nome usado no Pixel |
| `event_source_url` ou `page_location` | `event_source_url` | URL completa onde o evento ocorreu |
| UTMs e `landing_page` | Contexto de atribuição da integração | Preservar origem; não substituir por `other` |

- Conferir o client que recebe o transporte: campos presentes no GTM web precisam
  continuar disponíveis no Event Data do servidor antes das transformações.
- Aplicar o mapeamento por `tracking_schema = lead-v1` em todas as tags Meta,
  inclusive PageView com matching disponível, Lead, scores e faixas. Hashes nulos
  devem ser omitidos do matching, sem fallback para outra pessoa ou DDI fixo.
- Remover transformações, variáveis customizadas e opções de template que
  acrescentem país ou refaçam o hash nesse escopo. Preservar `fbp`, `fbc`,
  geografia, external_id e os demais parâmetros válidos já existentes.
- Manter os mesmos limiares e nomes de eventos derivados no navegador e servidor.
  Cada evento derivado recebe seu ID próprio, conforme a regra do GTM web.
- Verificar deduplicação no Gerenciador de Eventos e conferir se gateway e
  servidor estão emitindo uma cópia adicional do mesmo evento.
- Se a API operacional também emite Meta por conta própria, alinhar seu ID ao
  requestId ou desativar a emissão redundante. O payload operacional não passou
  a ser um payload exclusivo de hashes nesta alteração.

## Homologação conjunta

1. Cobrir v5/h0 a h5 e v6/h1 a h3. Fazer regressão da v7 e da página orgânica
   quando compartilham os contêineres alterados; a página orgânica não foi
   modificada no código desta entrega.
2. Para `+1 202-555-0100`, comparar com SHA-256 de **`12025550100`**, nunca
   `552025550100`. Para `+55 (31) 99999-0000`, comparar com SHA-256 de
   **`5531999990000`**. Para ` Lead@Example.COM `, comparar com SHA-256 de
   **`lead@example.com`**. Comparar os hashes em cada etapa, sem tentar decodificá-los.
3. Conferir cadastro e quiz no GTM Preview web/servidor e Meta Test Events:
   `em` e `ph` corretos, caminho completo, UTMs e correspondência de event_id.
   Em PageViews anteriores ao cadastro, esperar matching vazio.
4. Testar com UTMs, sem UTMs, com cookies legados incorretos, recarga do quiz,
   armazenamento indisponível, falha de API e nova tentativa. Um cadastro não
   pode receber a campanha ou os contatos de outro requestId.
5. Conferir ausência de contatos abertos no dataLayer e nos envios GA4. Confirmar
   score, respostas, faixas, grupo de WhatsApp e tag operacional por temperatura.
6. Validar a regra de conversão personalizada com caminhos que devem e que não
   devem corresponder. Se uma conversão de score depende da página de entrada,
   definir uma regra compatível com `landing_page` ou evento específico; não
   falsificar `event_source_url` do quiz como se o evento ocorresse no cadastro.
7. Publicar aplicação e tags em janela coordenada. É possível preparar as tags
   novas por schema sem interferir no fluxo antigo, mas manter compatibilidade
   com o contrato v6 anterior durante a transição até a publicação do app.
   Registrar versões dos contêineres e da aplicação para reversão conjunta.

Verificação local: `npm run test:tracking`. Os testes exercitam normalização de
todos os DDIs configurados, armazenamento, bootstrap, formulários v5/v6/v7, quiz,
falhas de API/crypto/GTM, atribuição e o snippet de matching. Eles não substituem
a inspeção dos contêineres e requests publicados nos ambientes externos.

Referências: [normalização Meta](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/customer-information-parameters),
[deduplicação Meta](https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events),
[URL e campanha no GA4](https://developers.google.com/analytics/devguides/collection/ga4/reference/config).

## Utilitário legado de webhooks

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


