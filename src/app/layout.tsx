import { Lato } from "next/font/google";
import { StepContextProvider } from "@/contexts/StepContext";
import { Sidebar } from "@/components/Sidebar";
import "./globals.css";

const LatoFont = Lato({
  variable: "--font-lato",
  weight: ["400", "700"],
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${LatoFont.variable} h-full antialiased`}>
      <head>
        <title>Onboard</title>
        <meta name="description" content="Welcome app for linux" />
      </head>
      <body className="min-h-full flex items-center">
        <StepContextProvider>
          <Sidebar />
          <main className="min-w-0 flex-1">{children}</main>
        </StepContextProvider>
      </body>
    </html>
  );
}
