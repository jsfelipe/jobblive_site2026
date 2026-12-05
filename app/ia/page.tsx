import type { Metadata } from "next";
import Navbar from "../components/ui/Navbar";
import Footer from "../components/layout/Footer";
import { IAHero } from "../components/ia/IAHero";
import { IAControleHumano } from "../components/ia/IAControleHumano";
import { IAStickyFeatures } from "../components/ia/IAStickyFeatures";
import { IAMCPIntegration } from "../components/ia/IAMCPIntegration";
import { IAAPIBanner } from "../components/ia/IAAPIBanner";
import FaqBlock from "../components/seo/FaqBlock";
import { getMetadataForPath } from "../lib/seo";

export const metadata: Metadata = getMetadataForPath("/ia");

export default function IAPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground font-sans">
      <Navbar />

      <main className="flex-grow">
        <section className="bg-secondary-50 pt-24 md:pt-32 pb-16 md:pb-24 border-b border-foreground/10 overflow-hidden relative">
          <IAHero />
        </section>

        <IAControleHumano />

        <IAStickyFeatures />

        <IAMCPIntegration />

        <FaqBlock
          title="Perguntas sobre a IA do JobbLive"
          intro="O que a inteligência artificial faz no sistema e o que continua com a equipe."
          items={[
            {
              question: "O que a IA do JobbLive faz?",
              answer:
                "A IA acelera o que mais consome tempo no dia a dia: conferir extrato, montar proposta e trazer planilha de orçamento para dentro do sistema.",
            },
            {
              question: "Como funciona a conciliação bancária com IA?",
              answer:
                "Informe a conta, o período ou importe o OFX. O JobbLive compara o extrato com os lançamentos, indica o que pode ser conciliado, o que parece taxa bancária e o que precisa de atenção. Itens com alta confiança ficam destacados para a equipe revisar e confirmar.",
            },
            {
              question: "A IA grava sozinha no sistema?",
              answer:
                "Não. A IA sugere, organiza e aponta o caminho. Itens importantes ficam visíveis para conferência e ajuste. O JobbLive só registra depois da confirmação da equipe.",
            },
            {
              question: "O JobbLive conecta com assistentes de IA?",
              answer:
                "Sim. Pelo Model Context Protocol (MCP), em clientes compatíveis como Cursor, Claude Desktop e VS Code. A conexão usa a mesma API REST do JobbLive, com a autenticação da conta.",
            },
          ]}
        />

        <IAAPIBanner />
      </main>

      <Footer />
    </div>
  );
}
