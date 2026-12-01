/**
 * Gutschein-Aktion: Skinlux legt beim Online-Kauf eines Gutscheins
 * einen Bonus auf den Gutscheinwert drauf (Kunde zahlt 100 €, Gutschein ist 115 € wert).
 *
 * Nach Ablauf von `endsAt` ist die Aktion automatisch aus – Pop-up, Hinweise
 * und Bonus-Gutschrift verschwinden ohne weiteres Deployment.
 */
export const VOUCHER_PROMO = {
    bonusPercent: 15,
    // Zeiten in Wiener Zeit (Winterzeit, UTC+1)
    startsAt: new Date("2026-12-01T00:00:00+01:00"),
    endsAt: new Date("2026-12-24T23:59:59+01:00"),
    endLabel: "24. Dezember",
} as const;

export function isVoucherPromoActive(now: Date = new Date()): boolean {
    return now >= VOUCHER_PROMO.startsAt && now <= VOUCHER_PROMO.endsAt;
}

/**
 * Gutscheinwert inkl. Bonus, auf volle Euro aufgerundet
 * (immer mindestens die versprochenen 15 %).
 */
export function getVoucherValueWithBonus(paidAmount: number): number {
    // Ganzzahlig rechnen, damit z. B. 20 × 1,15 nicht als 23,0000001 auf 24 aufgerundet wird
    return Math.ceil((paidAmount * (100 + VOUCHER_PROMO.bonusPercent)) / 100);
}

/**
 * Für den Admin-Bereich: Rechnet bei einem online im Aktionszeitraum bestellten
 * Gutschein den tatsächlich zu überweisenden Betrag zurück. Gibt `null` zurück,
 * wenn der Gutschein keinen Aktions-Bonus hat.
 * (Eindeutig, weil bezahlte Beträge volle Euro sind und der Faktor > 1 ist.)
 */
export function getPaidAmountForBonusVoucher(voucher: {
    amount: number | string;
    created_at: string;
    admin_created?: boolean | null;
}): number | null {
    if (voucher.admin_created) return null;
    if (!isVoucherPromoActive(new Date(voucher.created_at))) return null;

    const value = Number(voucher.amount);
    const guess = Math.floor(value / (1 + VOUCHER_PROMO.bonusPercent / 100));
    for (const paid of [guess, guess + 1, guess - 1]) {
        if (paid > 0 && getVoucherValueWithBonus(paid) === value) return paid;
    }
    return null;
}
