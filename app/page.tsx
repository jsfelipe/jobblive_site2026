import React from "react";
import Navbar from "./components/ui/Navbar";
import Hero from "./components/sections/Hero";
import Problemas from "./components/sections/Problemas";
import Solucao from "./components/sections/Solucao";
import GestaoAgil from "./components/sections/GestaoAgil";
import FinanceiroCompleto from "./components/sections/FinanceiroCompleto";
import IAChamada from "./components/sections/IAChamada";
import Modulos from "./components/sections/Modulos";
import Indicado from "./components/sections/Indicado";
// import Depoimentos from "./components/sections/Depoimentos";
import CTA from "./components/sections/CTA";
import FaqBlock from "./components/seo/FaqBlock";
import Footer from "./components/layout/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      {/* Menu de Navegação Superior */}
      <Navbar />

      {/* Seção Principal (Main) */}
      <main className="flex-1 flex flex-col justify-center">
        
        {/* Hero Section */}
        <Hero />
        
        {/* Seção Problemas */}
        <Problemas />
        
        {/* Seção Solução */}
        <Solucao />

        {/* Seção Gestão Ágil */}
        <GestaoAgil />

        {/* Seção Financeiro Completo */}
        <FinanceiroCompleto />

        {/* Seção Nova de IA do JobbLive */}
        <IAChamada />
        
        {/* Seção Módulos */}
        <Modulos />
        
        <Indicado />
        
        {/* Seção Depoimentos — ocultada temporariamente
        <Depoimentos />
        */}

        <FaqBlock
          title="Perguntas frequentes"
          intro="Respostas diretas sobre o que a JobbLive faz e para quem ela serve."
          items={[
            {
              question: "O que é a JobbLive?",
              answer:
                "A JobbLive é um sistema de gestão desenvolvido para agências, produtoras e empresas de eventos. A plataforma reúne em um único lugar o controle financeiro, gestão de projetos, orçamentos, contratos, fornecedores, notas fiscais, relatórios e muito mais.",
            },
            {
              question: "Para quais empresas a JobbLive é indicada?",
              answer:
                "A JobbLive foi desenvolvida para empresas que gerenciam projetos e equipes, especialmente agências de marketing, agências de live marketing, produtoras de eventos, empresas de eventos corporativos, empresas de comunicação e agências promocionais.",
            },
            {
              question: "A JobbLive substitui planilhas e outros sistemas?",
              answer:
                "Sim. A proposta da JobbLive é centralizar a operação da agência em um único sistema, reduzindo o uso de planilhas e ferramentas desconectadas.",
            },
            {
              question: "Preciso instalar algum programa?",
              answer:
                "Não. A JobbLive é uma plataforma online (SaaS), acessível pelo navegador, sem instalação. O teste grátis dura 7 dias e não pede cartão de crédito.",
            },
          ]}
        />

        {/* Seção CTA Final */}
        <CTA />

      </main>

      <Footer />
    </div>
  );
}
