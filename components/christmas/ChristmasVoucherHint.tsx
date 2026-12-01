"use client";

import { useEffect, useState } from "react";
import { Gift } from "lucide-react";

import {
    CHRISTMAS_THEME,
    christmasCountdownLabel,
    isChristmasActive,
} from "@/lib/campaigns/weihnachten";
import { VOUCHER_PROMO, getVoucherValueWithBonus, isVoucherPromoActive } from "@/lib/voucher-promo";

/** Festlicher Hinweis im Kopf der Gutschein-Seite (nur im Advent). */
export default function ChristmasVoucherHint() {
    const [countdown, setCountdown] = useState<string | null>(null);
    const [promoActive, setPromoActive] = useState(false);

    useEffect(() => {
        if (isChristmasActive()) {
            setCountdown(christmasCountdownLabel());
        }
        setPromoActive(isVoucherPromoActive());
    }, []);

    if (promoActive) {
        return (
            <div
                className="mx-auto mb-2 flex max-w-2xl flex-col items-center gap-4 rounded-2xl px-5 py-5 text-center sm:flex-row sm:px-6 sm:text-left"
                style={{
                    background: `radial-gradient(120% 140% at 0% 0%, ${CHRISTMAS_THEME.pine} 0%, ${CHRISTMAS_THEME.pineDeep} 75%)`,
                    color: CHRISTMAS_THEME.cream,
                    border: `1px solid ${CHRISTMAS_THEME.gold}66`,
                }}
            >
                <div
                    className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-full shadow-md"
                    style={{ backgroundColor: CHRISTMAS_THEME.gold, color: CHRISTMAS_THEME.pineDeep }}
                >
                    <span className="text-lg font-semibold leading-none">+{VOUCHER_PROMO.bonusPercent}%</span>
                    <Gift className="mt-1 h-3.5 w-3.5" strokeWidth={1.75} />
                </div>
                <div>
                    <p className="text-[0.7rem] uppercase tracking-[0.25em]" style={{ color: CHRISTMAS_THEME.goldSoft }}>
                        Weihnachts-Aktion · nur bis {VOUCHER_PROMO.endLabel}
                    </p>
                    <p className="mt-1 text-lg font-light leading-snug sm:text-xl">
                        Wir legen {VOUCHER_PROMO.bonusPercent}&nbsp;% auf jeden Gutschein drauf
                    </p>
                    <p className="mt-1 text-sm font-light opacity-80">
                        Sie zahlen z.&nbsp;B. €100 – der Gutschein ist €{getVoucherValueWithBonus(100)} wert. Der Bonus
                        wird automatisch gutgeschrieben.
                    </p>
                </div>
            </div>
        );
    }

    if (!countdown) {
        return null;
    }

    return (
        <div
            className="mx-auto mb-2 flex max-w-2xl flex-col items-center gap-2 rounded-2xl px-5 py-4 text-center sm:flex-row sm:text-left"
            style={{
                backgroundColor: CHRISTMAS_THEME.pine,
                color: CHRISTMAS_THEME.cream,
                border: `1px solid ${CHRISTMAS_THEME.gold}66`,
            }}
        >
            <Gift className="h-6 w-6 shrink-0" style={{ color: CHRISTMAS_THEME.gold }} strokeWidth={1.5} />
            <p className="text-sm font-light leading-relaxed">
                <span className="font-normal" style={{ color: CHRISTMAS_THEME.goldSoft }}>
                    {countdown}.
                </span>{" "}
                Der Gutschein ist das perfekte Weihnachtsgeschenk. Tipp: Für den Postversand
                rechtzeitig bestellen – per E-Mail geht es am schnellsten.
            </p>
        </div>
    );
}
