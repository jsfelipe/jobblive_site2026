import { getPublishedSegmentos } from "../config/segmentos";
import contactsData from "../config/contacts.json";
import { getSiteUrl } from "../lib/site";

export function GET() {
  const siteUrl = getSiteUrl();
  const segmentos = getPublishedSegmentos()
    .map(
      (segmento) =>
        `- [${segmento.name}](${siteUrl}/segmentos/${segmento.slug}): ${segmento.metaDescription}`
    )
    .join("\n");

  const body = `# JobbLive

> Software de gestão na web para agências de marketing, live marketing e eventos. Reúne projetos, orçamentos, tarefas e financeiro em um único sistema.

JobbLive é um SaaS acessível pelo navegador, sem instalação. A IA sugere conciliação de extrato, orçamento e importação de planilha; a equipe revisa e confirma antes do registro.

## Fatos

- Site: ${siteUrl}
- E-mail: ${contactsData.email}
- Idioma: pt-BR
- Teste grátis: 7 dias, sem cartão de crédito
- Plano Start: R$ 98/mês no anual (R$ 1.176/ano) ou R$ 120/mês. Inclui 2 usuários e 1 CNPJ
- Plano Enterprise: R$ 89,90 por usuário/mês no anual ou R$ 99,00 no mensal, a partir de 3 usuários, com CNPJs ilimitados
- IA no produto: conciliação de extrato ou OFX, orçamento a partir de briefing e importação de planilha
- Conexão externa: Model Context Protocol (MCP) e API REST, com autenticação da conta
- A IA não grava sozinha: a equipe confirma antes do JobbLive registrar

## Páginas

- [Home](${siteUrl}/): visão geral do software
- [Funcionalidades](${siteUrl}/funcionalidades): campanhas, orçamentos, tarefas e financeiro
- [IA](${siteUrl}/ia): conciliação, orçamentos, importação, MCP e API
- [Planos e preços](${siteUrl}/planos): Start e Enterprise
- [Dúvidas](${siteUrl}/duvidas): perguntas frequentes
- [Sobre](${siteUrl}/sobre): a plataforma
- [Teste grátis](${siteUrl}/teste-gratis): pedido de acesso por 7 dias
- [Política de Privacidade](${siteUrl}/politica-de-privacidade)
- [Termos de Uso](${siteUrl}/termos-de-uso)

## Segmentos

${segmentos}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
