import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { FaFilePdf } from "react-icons/fa";

// Shareable /resume/ link: a PDF can't carry link-preview tags, so this page does,
// then forwards visitors straight to the current (cache-busted) PDF.
const resumePdf = `/resume/Evans-Minot-Wood-Resume.pdf?v=${process.env.NEXT_PUBLIC_RESUME_VERSION}`;

export const metadata: Metadata = {
    title: "Resume - Evans Minot Wood",
    description: "Resume of Evans Minot Wood, Computer Science & Data Science student at WPI",
    openGraph: {
        title: "Resume - Evans Minot Wood",
        description: "Resume of Evans Minot Wood, Computer Science & Data Science student at WPI",
        url: "/resume/",
        type: "profile",
        images: [{ url: "/og/resume.png", width: 1200, height: 630 }],
    },
};

export default function ResumePage() {
    return (
        <main className="relative min-h-screen flex items-center justify-center px-4 pt-16 bg-background">
            <meta httpEquiv="refresh" content={`0; url=${resumePdf}`} />
            <div className="text-center max-w-xl">
                <FaFilePdf className="text-5xl text-blue-600 mx-auto mb-4" />
                <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-3">Opening resume…</h1>
                <p className="text-lg text-muted-foreground mb-8">If it doesn&apos;t open automatically, use the button below.</p>
                <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
                    <a href={resumePdf}>Open Resume (PDF)</a>
                </Button>
            </div>
        </main>
    );
}
