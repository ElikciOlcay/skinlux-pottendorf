"use client";

import { useEffect, useState } from "react";
import { isVoucherPromoActive } from "@/lib/voucher-promo";

/**
 * Ob die Gutschein-Aktion gerade läuft. Wird erst nach dem Mount im Browser
 * ausgewertet, damit statisch gerenderte Seiten nach Aktionsende nicht
 * weiter den Bonus zeigen und es keine Hydration-Unterschiede gibt.
 */
export function useVoucherPromo(): boolean {
    const [active, setActive] = useState(false);

    useEffect(() => {
        setActive(isVoucherPromoActive());
    }, []);

    return active;
}
