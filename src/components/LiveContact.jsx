"use client";

import { useContactNumber } from "@/context/ContactNumberContext";

export function LivePhoneText() {
  const { formattedPhone } = useContactNumber();
  return <>{formattedPhone}</>;
}

export function LiveWhatsAppLink({
  text,
  children,
  className,
  target = "_blank",
  rel = "noopener noreferrer",
  ...props
}) {
  const { getWhatsAppUrl } = useContactNumber();
  return (
    <a
      href={getWhatsAppUrl(text)}
      target={target}
      rel={rel}
      className={className}
      {...props}
    >
      {children}
    </a>
  );
}
