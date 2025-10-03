import "@/styles/globals.css";
import { ReactNode } from "react";
import Providers from "@/components/providers/Providers";

export const metadata = {
  title: "Linkbird",
  description: "AI-powered LinkedIn outreach platform",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(){try{var e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";if(e=e&&e!=="system"?e:t,document.documentElement){var d=document.documentElement;d.classList.remove("light","dark");d.classList.add(e);d.style.colorScheme=e}}catch(e){}}();`,
          }}
        />
      </head>
      <body className="min-h-screen bg-background text-foreground">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
