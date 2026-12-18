import { Metadata } from "next";
import { PREMIUM_FACIALS_OFFERS, WELCOME_FACIAL } from "@/lib/premium-facials";
import { FACIALS_FAQ } from "./faq";
import SignatureFacialsContent from "./SignatureFacialsContent";
import TreatmentSeoLinks from "@/components/seo/TreatmentSeoLinks";

export const metadata: Metadata = {
    title: { absolute: "Gesichtsbehandlungen & Circadia Facials in Pottendorf | Skinlux" },
    description: "Gesichtsbehandlungen in Pottendorf: kostenlose digitale Hautanalyse, Welcome Facial um 119 € und Circadia Facials für Unreinheiten, Rötungen, Pigmentflecken & Straffung.",
    alternates: {
        canonical: "https://pottendorf.skinlux.at/behandlungen/signature-facials",
    },
    openGraph: {
        title: "Gesichtsbehandlungen & Circadia Facials in Pottendorf | Skinlux",
        description: "Gesichtsbehandlungen in Pottendorf: kostenlose digitale Hautanalyse, Welcome Facial um 119 € und Circadia Facials für Unreinheiten, Rötungen, Pigmentflecken & Straffung.",
        url: "https://pottendorf.skinlux.at/behandlungen/signature-facials",
        type: "website",
        locale: "de_AT",
        siteName: "Skinlux Pottendorf",
    },
    twitter: {
        card: "summary_large_image",
        title: "Gesichtsbehandlungen & Circadia Facials in Pottendorf | Skinlux",
        description: "Gesichtsbehandlungen in Pottendorf: kostenlose digitale Hautanalyse, Welcome Facial um 119 € und Circadia Facials für Unreinheiten, Rötungen, Pigmentflecken & Straffung.",
    },
};

const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Premium Facials",
    name: "Signature Facials mit Circadia Professional",
    description: "Exklusive Premium Gesichtsbehandlungen mit Circadia Professional Produkten in Pottendorf. Maßgeschneiderte 90-Minuten Erlebnisse für individuelle Hautbedürfnisse.",
    provider: {
        "@id": "https://pottendorf.skinlux.at/#business",
    },
    areaServed: ["Pottendorf", "Baden", "Mödling", "Wiener Neustadt", "Niederösterreich"],
    offers: [
        {
            "@type": "Offer",
            name: "Kostenlose digitale Hautanalyse",
            price: "0",
            priceCurrency: "EUR",
            availability: "https://schema.org/InStock",
        },
        {
            "@type": "Offer",
            name: WELCOME_FACIAL.name,
            description: WELCOME_FACIAL.description,
            price: String(WELCOME_FACIAL.price),
            priceCurrency: "EUR",
            availability: "https://schema.org/InStock",
        },
        ...PREMIUM_FACIALS_OFFERS,
    ],
};

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FACIALS_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
};

const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
        {
            "@type": "ListItem",
            position: 1,
            name: "Startseite",
            item: "https://pottendorf.skinlux.at",
        },
        {
            "@type": "ListItem",
            position: 2,
            name: "Behandlungen",
            item: "https://pottendorf.skinlux.at/#treatments",
        },
        {
            "@type": "ListItem",
            position: 3,
            name: "Gesichtsbehandlungen",
            item: "https://pottendorf.skinlux.at/behandlungen/signature-facials",
        },
    ],
};

export default function SignatureFacialsPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            <SignatureFacialsContent />
            <TreatmentSeoLinks serviceSlug="signature-facials" />
        </>
    );
}
