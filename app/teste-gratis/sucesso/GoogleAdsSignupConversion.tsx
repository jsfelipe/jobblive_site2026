"use client";

import { useEffect } from "react";
import { trackSignupConversion } from "../../lib/tracking/ads";

export default function GoogleAdsSignupConversion() {
    useEffect(() => {
        let attempts = 0;
        const timer = window.setInterval(() => {
            attempts += 1;
            const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
            if (gtag && trackSignupConversion()) {
                window.clearInterval(timer);
            } else if (attempts >= 25) {
                window.clearInterval(timer);
            }
        }, 200);

        return () => window.clearInterval(timer);
    }, []);

    return null;
}
