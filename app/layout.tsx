import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "Buyer Leads App",
  description: "Mini app for managing buyer leads",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header style={{ padding: "1rem", background: "#e5e7eb" }}>
          <a href="/">🏡 Home</a> | <a href="/buyers">Buyers</a> | <a href="/buyers/new">New Lead</a>
        </header>
        <main style={{ padding: "2rem" }}>{children}</main>
      </body>
    </html>
  );
}
