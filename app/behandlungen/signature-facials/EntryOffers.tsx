import Image from "next/image";
import { Check } from "lucide-react";
import { WELCOME_FACIAL } from "@/lib/premium-facials";

interface EntryOffersProps {
    welcomeUrl: string;
    analysisUrl: string;
}

/** Die beiden Einstiegsangebote für Neukund:innen: Welcome Facial und kostenlose Hautanalyse. */
export default function EntryOffers({ welcomeUrl, analysisUrl }: EntryOffersProps) {
    return (
        <div className="grid lg:grid-cols-2 gap-6 md:gap-8 max-w-6xl mx-auto">
            <article
                id="welcome-facial"
                className="scroll-mt-28 flex flex-col p-6 md:p-10 bg-gray-50 border border-gray-200"
            >
                <p className="text-xs font-light tracking-[0.2em] uppercase text-gray-500 mb-3">
                    Dein erster Besuch
                </p>
                <h3 className="text-3xl md:text-4xl font-light text-black mb-4">{WELCOME_FACIAL.name}</h3>
                <p className="text-gray-600 font-light leading-relaxed mb-6">{WELCOME_FACIAL.description}</p>
                <ul className="space-y-3 mb-8">
                    {WELCOME_FACIAL.includes.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-gray-700 font-light">
                            <Check
                                className="w-4 h-4 mt-1 flex-shrink-0"
                                style={{ color: "var(--color-secondary)" }}
                                aria-hidden
                            />
                            <span>{item}</span>
                        </li>
                    ))}
                </ul>
                <div className="mt-auto">
                    <div className="text-4xl font-light text-black mb-4">{WELCOME_FACIAL.price} €</div>
                    <a
                        href={welcomeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-entry-offer="welcome-facial"
                        className="btn-primary w-full inline-flex items-center justify-center text-sm py-4"
                    >
                        Welcome Facial buchen
                    </a>
                </div>
            </article>

            <article
                id="kostenlose-hautanalyse"
                className="scroll-mt-28 flex flex-col bg-white border border-gray-200 overflow-hidden"
            >
                <div className="relative aspect-[16/7] bg-white">
                    <Image
                        src="/images/hautanalyse/hautanalyse.jpg"
                        alt="Digitale Hautanalyse mit dem OBSERV® 520X im Skinlux Studio Pottendorf"
                        fill
                        sizes="(min-width: 1024px) 560px, 100vw"
                        className="object-cover object-right"
                    />
                </div>
                <div className="flex flex-col flex-1 p-6 md:p-10">
                    <p className="text-xs font-light tracking-[0.2em] uppercase text-gray-500 mb-3">
                        Kostenlose digitale Hautanalyse
                    </p>
                    <h3 className="text-3xl md:text-4xl font-light text-black mb-4">
                        Dein Spiegel zeigt dir nicht alles.
                    </h3>
                    <p className="text-gray-600 font-light leading-relaxed mb-6">
                        Entdecke Hautmerkmale, die bei normalem Licht nicht immer erkennbar sind. Wir besprechen
                        deine Haut und empfehlen dir passende Behandlungen und Pflege.
                    </p>
                    <p className="text-sm text-black font-normal mb-8">
                        Pigmentierungen · Poren · Rötungen · Hautstruktur · Talgverteilung
                    </p>
                    <div className="mt-auto">
                        <a
                            href={analysisUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-entry-offer="kostenlose-hautanalyse"
                            className="btn-primary w-full inline-flex items-center justify-center text-sm py-4"
                        >
                            Kostenlose Hautanalyse buchen
                        </a>
                        <p className="text-sm text-gray-500 font-light mt-3">
                            Kostenlos und unverbindlich – auch ohne anschließende Behandlung.
                        </p>
                    </div>
                </div>
            </article>
        </div>
    );
}
