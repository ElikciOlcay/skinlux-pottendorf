"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, Gift, Clock } from "lucide-react";
import { VOUCHER_PROMO, getVoucherValueWithBonus, isVoucherPromoActive } from "@/lib/voucher-promo";
import { CHRISTMAS_THEME } from "@/lib/campaigns/weihnachten";

const STORAGE_KEY = "voucherPromoPopupShown";
const EXAMPLE_AMOUNTS = [50, 100, 200];

export default function VoucherPromoPopup() {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        if (!isVoucherPromoActive()) return;
        // Auf der Gutschein-Seite selbst steht die Aktion schon groß oben.
        if (pathname.startsWith("/gutscheine")) return;

        try {
            if (sessionStorage.getItem(STORAGE_KEY)) return;
        } catch {
            // Storage blockiert – Pop-up trotzdem einmal zeigen
        }

        const timer = setTimeout(() => {
            setIsOpen(true);
            try {
                sessionStorage.setItem(STORAGE_KEY, "true");
            } catch {
                // ignorieren
            }
        }, 2500);

        return () => clearTimeout(timer);
    }, [pathname]);

    useEffect(() => {
        if (!isOpen) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [isOpen]);

    const close = () => setIsOpen(false);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={close}
                        className="fixed inset-0 bg-black/60 z-[60]"
                    />

                    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 pointer-events-none">
                        <motion.div
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="voucher-promo-title"
                            initial={{ opacity: 0, scale: 0.92, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.92, y: 20 }}
                            transition={{ duration: 0.35, ease: "easeOut" }}
                            className="pointer-events-auto w-full max-w-md max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl"
                            style={{ backgroundColor: CHRISTMAS_THEME.cream }}
                        >
                            {/* Kopfbereich */}
                            <div
                                className="relative px-6 pt-10 pb-8 sm:px-10 text-center overflow-hidden rounded-t-2xl"
                                style={{
                                    background: `radial-gradient(120% 140% at 0% 0%, ${CHRISTMAS_THEME.pine} 0%, ${CHRISTMAS_THEME.pineDeep} 75%)`,
                                    color: CHRISTMAS_THEME.cream,
                                }}
                            >
                                {/* dezente Schneeflocken-Punkte */}
                                <div
                                    aria-hidden
                                    className="absolute inset-0 opacity-[0.15]"
                                    style={{
                                        backgroundImage:
                                            "radial-gradient(circle, #fff 1px, transparent 1.5px), radial-gradient(circle, #fff 1px, transparent 1.5px)",
                                        backgroundSize: "38px 38px, 22px 22px",
                                        backgroundPosition: "0 0, 11px 14px",
                                    }}
                                />

                                <button
                                    onClick={close}
                                    className="absolute top-3 right-3 p-2 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                                    aria-label="Schließen"
                                >
                                    <X className="w-6 h-6" strokeWidth={1.5} />
                                </button>

                                <div className="relative">
                                    <div
                                        className="mx-auto mb-4 w-20 h-20 rounded-full flex flex-col items-center justify-center shadow-lg"
                                        style={{ backgroundColor: CHRISTMAS_THEME.gold, color: CHRISTMAS_THEME.pineDeep }}
                                    >
                                        <span className="text-2xl font-semibold leading-none">+{VOUCHER_PROMO.bonusPercent}%</span>
                                        <span className="text-[9px] tracking-[0.2em] uppercase mt-1">geschenkt</span>
                                    </div>
                                    <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: CHRISTMAS_THEME.goldSoft }}>
                                        Weihnachts-Aktion
                                    </p>
                                    <h3 id="voucher-promo-title" className="text-3xl sm:text-4xl font-light leading-tight" style={{ color: CHRISTMAS_THEME.cream }}>
                                        Wir legen <span style={{ color: CHRISTMAS_THEME.goldSoft }}>{VOUCHER_PROMO.bonusPercent}&nbsp;%</span>
                                        <br />
                                        auf Ihren Gutschein drauf
                                    </h3>
                                </div>
                            </div>

                            {/* Inhalt */}
                            <div className="px-6 py-7 sm:px-10 text-center">
                                <p className="font-light mb-6" style={{ color: CHRISTMAS_THEME.pineDeep, opacity: 0.8 }}>
                                    Verschenken Sie Schönheit – und wir schenken noch etwas dazu. Beim Kauf eines
                                    Gutscheins erhöhen wir den Wert automatisch um {VOUCHER_PROMO.bonusPercent}&nbsp;%.
                                </p>

                                <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-6">
                                    {EXAMPLE_AMOUNTS.map((amount) => (
                                        <div
                                            key={amount}
                                            className="rounded-xl bg-white py-3 px-1"
                                            style={{ border: `1px solid ${CHRISTMAS_THEME.gold}66` }}
                                        >
                                            <p className="text-xs text-gray-500 mb-1">Sie zahlen €{amount}</p>
                                            <p className="text-xl font-medium" style={{ color: CHRISTMAS_THEME.pine }}>
                                                €{getVoucherValueWithBonus(amount)}
                                            </p>
                                            <p className="text-[11px] text-gray-500">Gutschein-Wert</p>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex items-center justify-center gap-2 mb-6" style={{ color: CHRISTMAS_THEME.berry }}>
                                    <Clock className="w-4 h-4" strokeWidth={1.5} />
                                    <p className="text-xs tracking-widest uppercase">Nur bis {VOUCHER_PROMO.endLabel}</p>
                                </div>

                                <div className="flex flex-col gap-3">
                                    <Link
                                        href="/gutscheine"
                                        onClick={close}
                                        className="inline-flex items-center justify-center gap-2 py-4 px-6 text-sm font-normal uppercase tracking-widest min-h-[48px] rounded-full shadow-lg transition-transform hover:-translate-y-0.5"
                                        style={{ backgroundColor: CHRISTMAS_THEME.pine, color: CHRISTMAS_THEME.cream }}
                                    >
                                        <Gift className="w-5 h-5" strokeWidth={1.5} />
                                        Gutschein mit Bonus sichern
                                    </Link>
                                    <button
                                        onClick={close}
                                        className="text-sm text-gray-500 hover:text-black transition-colors py-2"
                                    >
                                        Vielleicht später
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
}
