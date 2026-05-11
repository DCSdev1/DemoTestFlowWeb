import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TestFlow Demo Web",
  description: "Demo web empresarial para enseñar flujos de automatización OK y KO con TestFlow."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
