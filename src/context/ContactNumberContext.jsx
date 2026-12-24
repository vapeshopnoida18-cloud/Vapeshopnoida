"use client";

import { createContext, useContext, useState, useEffect, useMemo } from "react";
import { WHATSAPP_NUMBER } from "@/data/products";

const API_URL =
  "https://analog-mediumvioletred-starling-21.hostingersite.com/api/public/sites/vape-shop-noida";

function normalizeNumber(raw) {
  const digits = String(raw || "").replace(/\D/g, "");
  if (!digits) return WHATSAPP_NUMBER;
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

function formatIndianPhone(digits) {
  if (digits.length === 12 && digits.startsWith("91")) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  return `+${digits}`;
}

const ContactNumberContext = createContext(null);

export function ContactNumberProvider({ children }) {
  const [whatsappDigits, setWhatsappDigits] = useState(WHATSAPP_NUMBER);

  useEffect(() => {
    let active = true;
    fetch(API_URL, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        const incoming =
          data.whatsappDigits || data.whatsapp || data.phone || data.tel;
        if (incoming) {
          setWhatsappDigits(normalizeNumber(incoming));
        }
      })
      .catch(() => {
        // Keep fallback WHATSAPP_NUMBER if network fails
      });
    return () => {
      active = false;
    };
  }, []);

  const value = useMemo(() => {
    const formattedPhone = formatIndianPhone(whatsappDigits);
    const telHref = `tel:+${whatsappDigits}`;
    const getWhatsAppUrl = (text) => {
      if (!text) return `https://wa.me/${whatsappDigits}`;
      return `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(text)}`;
    };

    return {
      whatsappDigits,
      formattedPhone,
      telHref,
      getWhatsAppUrl,
    };
  }, [whatsappDigits]);

  return (
    <ContactNumberContext.Provider value={value}>
      {children}
    </ContactNumberContext.Provider>
  );
}

export function useContactNumber() {
  const context = useContext(ContactNumberContext);
  if (!context) {
    const fallbackDigits = WHATSAPP_NUMBER;
    return {
      whatsappDigits: fallbackDigits,
      formattedPhone: formatIndianPhone(fallbackDigits),
      telHref: `tel:+${fallbackDigits}`,
      getWhatsAppUrl: (text) =>
        text
          ? `https://wa.me/${fallbackDigits}?text=${encodeURIComponent(text)}`
          : `https://wa.me/${fallbackDigits}`,
    };
  }
  return context;
}
