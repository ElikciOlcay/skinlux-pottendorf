"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/layout/Header";
import ChristmasBanner from "@/components/christmas/ChristmasBanner";
import Footer from "@/components/layout/Footer";
import ChatWidget from "@/components/chat/ChatWidget";
import NewsWidget from "@/components/ui/NewsWidget";
import VoucherPromoPopup from "@/components/ui/VoucherPromoPopup";
import ConversionTracker from "@/components/analytics/ConversionTracker";
import MetaPixel from "@/components/analytics/MetaPixel";

interface ConditionalLayoutProps {
    children: React.ReactNode;
}

export default function ConditionalLayout({ children }: ConditionalLayoutProps) {
    const pathname = usePathname();
    const isAdminRoute = pathname.startsWith('/admin');
    const isCampaignLanding = pathname.startsWith('/aktion/');

    if (isCampaignLanding) {
        return (
            <>
                {children}
                <MetaPixel />
                <ConversionTracker />
            </>
        );
    }

    if (isAdminRoute) {
        // Admin-Bereich: Keine Navigation, Footer oder Popups
        return (
            <div className="min-h-screen">
                {children}
            </div>
        );
    }

    // Normale Website: Mit Header, Footer
    return (
        <>
            <ChristmasBanner />
            <Header />
            <main className="min-h-screen">
                {children}
            </main>
            <Footer />
            <NewsWidget />
            <ChatWidget />
            <VoucherPromoPopup />
            <MetaPixel />
            <ConversionTracker />
        </>
    );
} 