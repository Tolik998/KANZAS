import type { Metadata } from "next";
import "./globals.css";
import { LangProvider } from "@/lib/langContext";

export const metadata: Metadata = {
  title: "KANZAS Steakhouse Kokshetau",
  description: "Premium steakhouse in Kokshetau offering KazBeef steaks, BBQ dishes, burgers, seafood and grill specialties.",
  keywords: ["Kanzas", "Kanzas Kokshetau", "Steakhouse Kokshetau", "Restaurant Kokshetau", "KazBeef Steak", "BBQ Restaurant", "Grill House Kazakhstan"],
  openGraph: {
    title: "KANZAS Steakhouse Kokshetau",
    description: "Premium steakhouse in Kokshetau offering KazBeef steaks, BBQ dishes, burgers, seafood and grill specialties.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <LangProvider>
          {children}
        </LangProvider>
      </body>
    </html>
  );
}
