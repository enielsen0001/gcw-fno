import { ThemeProvider } from "@/context/ThemeContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Plus_Jakarta_Sans, Lora, Source_Code_Pro, Albert_Sans, Syne, IBM_Plex_Mono, Inter, Atkinson_Hyperlegible } from "next/font/google";
import "@/lib/main.js";
import { baseMetadata } from "@/constants/metadata";



const plusJakartaSans = Plus_Jakarta_Sans({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    variable: "--font-plus-jakarta-sans",
    display: 'swap',
});

const lora = Lora({
    subsets: ['latin'],
    style: ['italic', 'normal'],
    variable: '--font-serif',
    display: 'swap',
});

const atkinsonHyperlegible = Atkinson_Hyperlegible({
    subsets: ['latin'],
    style: ['normal'],
    variable: '--font-mono',
    display: 'swap',
    weight: "400"
});

const sourceCodePro = Source_Code_Pro({
    subsets: ['latin'],
    style: ['normal'],
    variable: '--font-mono',
    display: 'swap',
});


export const metadata = baseMetadata;

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body className="bg-background text-foreground">
                <ThemeProvider>
                    <svg className="absolute h-0 w-0" aria-hidden="true" focusable="false">
                        <defs>
                            <linearGradient id="accent-arrow-gradient" gradientUnits="userSpaceOnUse" x1="0" y1="24" x2="24" y2="0">
                                <stop offset="0%" stopColor="#06ACE9" />
                                <stop offset="50%" stopColor="#DE04AA" />
                                <stop offset="100%" stopColor="#E4572E" />
                            </linearGradient>
                        </defs>
                    </svg>
                    <Header />
                    <main className="pt-12">{children}</main>
                    <Footer />
                </ThemeProvider>
            </body>
        </html>
    );
}
