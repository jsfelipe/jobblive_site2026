import { absoluteUrl, getSiteUrl } from "./site";

export const LOGO_PATH = "/assets/img/jobblive-logo.png";
export const LOGO_WIDTH = 1296;
export const LOGO_HEIGHT = 276;

export function getStartPlanOffer() {
  return {
    "@type": "AggregateOffer",
    lowPrice: "98.00",
    highPrice: "120.00",
    priceCurrency: "BRL",
    offerCount: 2,
    url: absoluteUrl("/planos"),
    availability: "https://schema.org/InStock",
    description:
      "Plano Start: R$ 98/mês no anual ou R$ 120/mês. Teste grátis de 7 dias, sem cartão.",
  };
}

export function getSoftwareApplication(options: {
  name: string;
  description: string;
  url: string;
}) {
  const siteUrl = getSiteUrl();

  return {
    "@type": "SoftwareApplication",
    name: options.name,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: options.url,
    description: options.description,
    image: absoluteUrl("/assets/img/og-default.jpg"),
    offers: getStartPlanOffer(),
    provider: {
      "@id": `${siteUrl}/#organization`,
    },
  };
}
