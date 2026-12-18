"use client";

import { SHORE_BOOKING_URL, getShoreBookingUrl } from "@/lib/booking";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Sparkles, Heart, Check, Clock, Shield, Award } from "lucide-react";
import { useRef } from "react";
import { FEATURES } from "@/lib/features";
import FacialsOverview from "./FacialsOverview";
import EntryOffers from "./EntryOffers";
import { FACIALS_FAQ } from "./faq";

const WELCOME_FACIAL_URL = getShoreBookingUrl("website", { utm_content: "welcome-facial" });
const HAUTANALYSE_URL = getShoreBookingUrl("website", { utm_content: "kostenlose-hautanalyse" });

export default function SignatureFacialsContent() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

    const vorteile = [
        {
            icon: Sparkles,
            title: "Circadia Professional",
            description: "Exklusive Kosmetik-Linie mit wissenschaftlich bewährten Wirkstoffen",
            stat: "100%",
            statLabel: "Premium Qualität"
        },
        {
            icon: Heart,
            title: "Individuelle Erfahrung",
            description: "Jede Behandlung wird auf deine Haut und ihre aktuellen Bedürfnisse abgestimmt",
            stat: "100%",
            statLabel: "Individuell"
        },
        {
            icon: Clock,
            title: "Premium Zeit",
            description: "Rund 90 Minuten Zeit für deine Haut – inklusive Beratung und Pflegeempfehlung",
            stat: "1:30",
            statLabel: "Stunden"
        },
        {
            icon: Shield,
            title: "Ehrliche Beratung",
            description: "Wir empfehlen dir nur, was deine Haut wirklich braucht – ohne Verkaufsdruck",
            stat: "1:1",
            statLabel: "Persönlich"
        }
    ];

    const ablauf = [
        ...(FEATURES.HAUTANALYSE_ENABLED ? [{
            step: "01",
            title: "Hautanalyse",
            description: "Detaillierte Hautanalyse und Auswahl der passenden Circadia-Produkte"
        }] : []),
        {
            step: FEATURES.HAUTANALYSE_ENABLED ? "02" : "01",
            title: "Reinigung",
            description: "Professionelle Hautreinigung mit speziellen Circadia-Reinigungsprodukten"
        },
        {
            step: FEATURES.HAUTANALYSE_ENABLED ? "03" : "02",
            title: "Peeling",
            description: "Sanftes Enzym-Peeling oder Gel-Peeling für optimale Hautpflege"
        },
        {
            step: FEATURES.HAUTANALYSE_ENABLED ? "04" : "03",
            title: "Ausreinigung",
            description: "Manuelle Ausreinigung und Behandlung problematischer Hautpartien"
        },
        {
            step: FEATURES.HAUTANALYSE_ENABLED ? "05" : "04",
            title: "Massage & Maske",
            description: "Entspannende Gesichtsmassage und individuell abgestimmte Maske"
        },
        {
            step: FEATURES.HAUTANALYSE_ENABLED ? "06" : "05",
            title: "Abschlusspflege",
            description: "Finale Pflege mit hochwertigen Circadia-Produkten für langanhaltende Ergebnisse"
        }
    ];

    return (
        <main className="min-h-screen bg-white">
            {/* Hero Section */}
            <section ref={containerRef} className="relative lg:min-h-screen flex items-center overflow-hidden pb-16 lg:pb-0">
                {/* Background Pattern */}
                <motion.div
                    style={{ y }}
                    className="absolute inset-0 opacity-5"
                >
                    <div className="absolute inset-0" style={{
                        backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(240, 163, 188, 0.3) 35px, rgba(240, 163, 188, 0.3) 70px)`
                    }} />
                </motion.div>

                <div className="container relative z-10 pt-24">
                    <Link
                        href="/#treatments"
                        className="inline-flex items-center gap-2 text-sm font-light text-gray-600 hover:text-black transition-colors mb-8"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Zurück
                    </Link>

                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* Left Content */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <p className="text-sm font-light tracking-[0.2em] uppercase text-gray-600 mb-6">
                                Gesichtsbehandlungen in Pottendorf
                            </p>

                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light mb-8 leading-tight text-black">
                                Schöne Haut beginnt damit,{" "}
                                <span style={{ color: 'var(--color-secondary)' }}>sie zu verstehen.</span>
                            </h1>

                            <p className="text-xl text-gray-600 font-light mb-8 leading-relaxed">
                                Individuelle Gesichtsbehandlungen, digitale Hautanalyse und professionelle
                                Wirkstoffkosmetik – abgestimmt auf deine Haut.
                            </p>

                            <div className="grid grid-cols-3 gap-4 mb-10">
                                {[
                                    { icon: Check, text: "Hautanalyse" },
                                    { icon: Check, text: "Individuell" },
                                    { icon: Check, text: "Circadia" }
                                ].map((item, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                                        className="flex items-center gap-2"
                                    >
                                        <item.icon className="w-4 h-4" style={{ color: 'var(--color-secondary)' }} />
                                        <span className="text-sm text-gray-700 font-light">{item.text}</span>
                                    </motion.div>
                                ))}
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <a
                                    href={HAUTANALYSE_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    data-entry-offer="kostenlose-hautanalyse"
                                    className="btn-primary inline-flex items-center justify-center text-sm px-8 py-4"
                                >
                                    Kostenlose Hautanalyse buchen
                                </a>
                                <a
                                    href="#welcome-facial"
                                    className="btn-secondary inline-flex items-center justify-center text-sm px-8 py-4"
                                >
                                    Welcome Facial · 119 €
                                </a>
                            </div>

                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.8, delay: 0.6 }}
                                className="mt-6 text-sm text-gray-600 font-light"
                            >
                                Unverbindlich und individuell
                            </motion.p>
                        </motion.div>

                        {/* Right Content - Video */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8 }}
                            className="relative"
                        >
                            <div className="relative aspect-[4/5] bg-gray-100 overflow-hidden rounded-xl shadow-lg">
                                <video
                                    src="/videos/signature-hero.mp4"
                                    autoPlay
                                    muted
                                    loop
                                    playsInline
                                    className="w-full h-full object-cover"
                                    poster="/images/treatments/signature-facials.jpg"
                                />
                                <div className="absolute -inset-4 border-2 border-secondary opacity-20 rounded-xl" />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Einstieg für Neukunden */}
            <section id="einstieg" className="py-20 bg-white scroll-mt-20">
                <div className="container">
                    <div className="text-center mb-12 max-w-2xl mx-auto">
                        <span className="text-sm font-light tracking-[0.3em] uppercase text-gray-500 mb-4 block">
                            Neu bei Skinlux?
                        </span>
                        <h2 className="text-4xl md:text-5xl font-light mb-6 text-black">
                            Der <span style={{ color: 'var(--color-secondary)' }}>Einstieg</span> für Neukunden
                        </h2>
                        <p className="text-lg text-gray-600 font-light">
                            Du weißt noch nicht, welche Behandlung zu dir passt? Starte mit einem dieser beiden Angebote –
                            wir finden gemeinsam heraus, was deine Haut braucht.
                        </p>
                    </div>
                    <EntryOffers welcomeUrl={WELCOME_FACIAL_URL} analysisUrl={HAUTANALYSE_URL} />
                </div>
            </section>

            {/* Vorteile */}
            <section className="py-20 bg-gray-50">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-16"
                    >
                        <span className="text-sm font-light tracking-[0.3em] uppercase text-gray-500 mb-4 block">
                            Warum Skinlux
                        </span>
                        <h2 className="text-4xl md:text-5xl font-light mb-6 text-black">
                            Der <span style={{ color: 'var(--color-secondary)' }}>Unterschied</span>
                        </h2>
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        {vorteile.map((vorteil, index) => (
                            <motion.div
                                key={vorteil.title}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className="flex gap-6 p-8 bg-white border border-gray-100 hover:border-secondary/30 transition-colors group"
                            >
                                <div
                                    className="w-16 h-16 flex-shrink-0 flex items-center justify-center"
                                    style={{ backgroundColor: 'rgba(240, 163, 188, 0.1)' }}
                                >
                                    <vorteil.icon
                                        className="w-8 h-8"
                                        style={{ color: 'var(--color-secondary)' }}
                                        strokeWidth={1.5}
                                    />
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-start justify-between mb-3">
                                        <h3 className="text-xl font-light text-black">
                                            {vorteil.title}
                                        </h3>
                                        <div className="text-right">
                                            <div className="text-2xl font-light" style={{ color: 'var(--color-secondary)' }}>
                                                {vorteil.stat}
                                            </div>
                                            <div className="text-xs text-gray-500 font-light">
                                                {vorteil.statLabel}
                                            </div>
                                        </div>
                                    </div>
                                    <p className="text-gray-600 font-light">
                                        {vorteil.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Behandlungsablauf */}
            <section className="py-20 bg-white">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-16"
                    >
                        <span className="text-sm font-light tracking-[0.3em] uppercase text-gray-500 mb-4 block">
                            So läuft es ab
                        </span>
                        <h2 className="text-4xl md:text-5xl font-light mb-6 text-black">
                            Der <span style={{ color: 'var(--color-secondary)' }}>Behandlungsablauf</span>
                        </h2>
                    </motion.div>

                    <div className="max-w-4xl mx-auto">
                        {ablauf.map((schritt, index) => (
                            <motion.div
                                key={schritt.step}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className="flex items-start gap-8 mb-12 last:mb-0"
                            >
                                <div
                                    className="w-16 h-16 flex-shrink-0 flex items-center justify-center text-2xl font-light"
                                    style={{
                                        backgroundColor: 'var(--color-secondary)',
                                        color: 'white'
                                    }}
                                >
                                    {schritt.step}
                                </div>
                                <div className="flex-1 pt-2">
                                    <h3 className="text-xl font-light mb-2 text-black">
                                        {schritt.title}
                                    </h3>
                                    <p className="text-gray-600 font-light">
                                        {schritt.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing */}
            <section id="preise" className="py-20 bg-white">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-16"
                    >
                        <span className="text-sm font-light tracking-[0.3em] uppercase text-gray-500 mb-4 block">
                            Behandlungen & Preise
                        </span>
                        <h2 className="text-4xl md:text-5xl font-light mb-6 text-black">
                            Was braucht <span style={{ color: 'var(--color-secondary)' }}>deine Haut?</span>
                        </h2>
                        <p className="text-lg text-gray-600 font-light max-w-2xl mx-auto">
                            Wähle nach deinem Hautbedürfnis – Behandlung, Preis und alle Details findest du direkt darunter.
                        </p>
                    </motion.div>

                    <FacialsOverview bookingUrl={SHORE_BOOKING_URL} />

                    <div className="max-w-5xl mx-auto mt-8 p-6 md:p-8 bg-gray-50 border border-gray-200 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <p className="text-lg font-light text-black">
                            Unsicher? Starte mit der kostenlosen Hautanalyse oder dem Welcome Facial.
                        </p>
                        <a href="#einstieg" className="btn-secondary inline-flex items-center justify-center flex-shrink-0">
                            Zum Einstieg
                        </a>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="max-w-4xl mx-auto mt-12 p-8 bg-gray-50 border border-gray-200"
                    >
                        <h3 className="text-lg font-light mb-4 text-black">
                            Paket-Angebote
                        </h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <p className="font-light mb-2" style={{ color: 'var(--color-secondary)' }}>
                                    3er Paket: 5% Rabatt
                                </p>
                                <p className="text-sm font-light text-gray-600">
                                    Bei Buchung von 3 Behandlungen
                                </p>
                            </div>
                            <div>
                                <p className="font-light mb-2" style={{ color: 'var(--color-secondary)' }}>
                                    5er Paket: 10% Rabatt
                                </p>
                                <p className="text-sm font-light text-gray-600">
                                    Bei Buchung von 5 Behandlungen
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>


            {/* FAQ */}
            <section id="faq" className="py-20 bg-gray-50">
                <div className="container">
                    <div className="text-center mb-12">
                        <span className="text-sm font-light tracking-[0.3em] uppercase text-gray-500 mb-4 block">
                            Häufige Fragen
                        </span>
                        <h2 className="text-4xl md:text-5xl font-light text-black">
                            Gut zu <span style={{ color: 'var(--color-secondary)' }}>wissen</span>
                        </h2>
                    </div>
                    <div className="max-w-3xl mx-auto divide-y divide-gray-200 border-y border-gray-200">
                        {FACIALS_FAQ.map((item) => (
                            <details key={item.question} className="group py-5">
                                <summary className="cursor-pointer list-none flex items-center justify-between gap-4 text-lg font-light text-black">
                                    {item.question}
                                    <span className="text-2xl leading-none text-gray-400 transition-transform group-open:rotate-45" aria-hidden>+</span>
                                </summary>
                                <p className="pt-3 text-gray-600 font-light leading-relaxed">{item.answer}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="py-20 bg-black text-white text-center">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <Award className="w-16 h-16 mx-auto mb-6" style={{ color: 'var(--color-secondary)' }} />
                        <h2 className="text-3xl md:text-4xl font-light mb-4 text-white">
                            Finde heraus, was deine Haut braucht
                        </h2>
                        <p className="text-lg font-light text-gray-400 mb-8 max-w-2xl mx-auto">
                            Starte mit der kostenlosen Hautanalyse oder gönn dir gleich das Welcome Facial –
                            im Studio Pottendorf, Dr. Heinz-Fischer-Straße 3/2.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a
                                href={HAUTANALYSE_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-entry-offer="kostenlose-hautanalyse"
                                className="btn-primary inline-flex items-center justify-center py-4"
                            >
                                Kostenlose Hautanalyse buchen
                            </a>
                            <a
                                href={WELCOME_FACIAL_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-entry-offer="welcome-facial"
                                className="inline-flex items-center justify-center px-6 py-4 border border-white/40 text-white text-xs font-light tracking-widest uppercase hover:bg-white hover:text-black transition-colors"
                            >
                                Welcome Facial · 119 €
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Cross-Links zu verwandten Behandlungen */}
            <section className="py-16 md:py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-10">
                        <h2 className="text-2xl md:text-3xl font-light text-black mb-3">
                            Weitere Behandlungen
                        </h2>
                        <p className="text-gray-600 font-light">
                            Entdecke unser vollständiges Behandlungsangebot
                        </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
                        <Link href="/behandlungen/hydra-facial" className="group p-6 bg-white hover:bg-gray-100 transition-colors">
                            <h3 className="text-lg font-light text-black mb-2 group-hover:text-gray-700">HydraFacial®</h3>
                            <p className="text-sm text-gray-500 font-light">Revolutionäre 3-in-1 Behandlung für sofort sichtbare Ergebnisse</p>
                        </Link>
                        <Link href="/preise/laser" className="group p-6 bg-white hover:bg-gray-100 transition-colors">
                            <h3 className="text-lg font-light text-black mb-2 group-hover:text-gray-700">Laser Preise</h3>
                            <p className="text-sm text-gray-500 font-light">Aktuelle Preise für alle Laser-Behandlungszonen</p>
                        </Link>
                        <Link href="/behandlungen/hautanalyse" className="group p-6 bg-white hover:bg-gray-100 transition-colors">
                            <h3 className="text-lg font-light text-black mb-2 group-hover:text-gray-700">Hautanalyse</h3>
                            <p className="text-sm text-gray-500 font-light">Professionelle Analyse mit modernster HD-Technologie</p>
                        </Link>
                        <Link href="/behandlungen/laser-haarentfernung" className="group p-6 bg-white hover:bg-gray-100 transition-colors">
                            <h3 className="text-lg font-light text-black mb-2 group-hover:text-gray-700">Laser Haarentfernung</h3>
                            <p className="text-sm text-gray-500 font-light">Dauerhafte Haarentfernung mit Diodenlaser-Technologie</p>
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
