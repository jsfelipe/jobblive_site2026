import React from "react";
import contactsData from "../../config/contacts.json";
import seoData from "../../config/seo.json";
import { absoluteUrl, getSiteUrl } from "../../lib/site";
import { getSoftwareApplication, LOGO_HEIGHT, LOGO_PATH, LOGO_WIDTH } from "../../lib/schema";
import JsonLd from "./JsonLd";

/**
 * Schema global Organization + WebSite + SoftwareApplication (sitewide).
 */
export default function SiteJsonLd() {
  const siteUrl = getSiteUrl();
  const email = contactsData.email || "atendimento@sistemajobb.com.br";
  const description = seoData["/"].description;
  const sameAs = [
    contactsData.instagram,
    // contactsData.linkedin,
    contactsData.facebook,
    contactsData.tiktok,
    contactsData.youtube,
  ].filter((url): url is string => Boolean(url && url.trim()));

  const data = {
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "JobbLive",
        url: siteUrl,
        email,
        logo: {
          "@type": "ImageObject",
          url: absoluteUrl(LOGO_PATH),
          width: LOGO_WIDTH,
          height: LOGO_HEIGHT,
        },
        ...(sameAs.length > 0 ? { sameAs } : {}),
        ...(contactsData.phone
          ? {
              contactPoint: {
                "@type": "ContactPoint",
                telephone: `+55${contactsData.phone}`,
                contactType: "customer support",
                availableLanguage: ["Portuguese"],
              },
            }
          : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "JobbLive",
        description,
        inLanguage: "pt-BR",
        publisher: {
          "@id": `${siteUrl}/#organization`,
        },
      },
      {
        ...getSoftwareApplication({
          name: "JobbLive",
          description,
          url: siteUrl,
        }),
        "@id": `${siteUrl}/#software`,
      },
    ],
  };

  return <JsonLd data={data} />;
}
