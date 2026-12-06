import { WindowWithDataLayer } from "./types";

export const GOOGLE_ADS_ID = "AW-1032920055";
export const GOOGLE_ADS_SIGNUP_LABEL = "AW-1032920055/wk5vCOW468UdEPe3xOwD";

export const pageview = (url: string) => {
    const win = window as unknown as WindowWithDataLayer;
    if (win.gtag) {
        win.gtag("config", GOOGLE_ADS_ID, { page_path: url });
    }
};

let lastSignupConversionAt = 0;

export const trackSignupConversion = () => {
    const win = window as unknown as WindowWithDataLayer;
    if (!win.gtag) return false;
    const now = Date.now();
    if (now - lastSignupConversionAt < 1500) return true;
    lastSignupConversionAt = now;
    win.gtag("event", "conversion", {
        send_to: GOOGLE_ADS_SIGNUP_LABEL,
        value: 1.0,
        currency: "BRL",
    });
    return true;
};
