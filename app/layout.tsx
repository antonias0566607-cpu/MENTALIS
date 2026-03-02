import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { ensureOwnerUser } from "@/lib/bootstrap/ensure-owner";

export const metadata: Metadata = {
  title: "MENTALIS · Plataforma Cognitiva",
  description:
    "MENTALIS é uma plataforma educacional cognitiva estruturada, com foco em disciplina intelectual, XP, provas e hierarquia."
};

export default async function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  try {
    await ensureOwnerUser();
  } catch {
    // DB pode não estar pronto; seed manual ou migrate primeiro.
  }
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}

