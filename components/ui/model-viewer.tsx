"use client";

import { useEffect } from "react";

declare module "react" {
    // eslint-disable-next-line @typescript-eslint/no-namespace
    namespace JSX {
        interface IntrinsicElements {
            "model-viewer": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
                src: string;
                poster?: string;
                alt?: string;
                "camera-controls"?: string;
                "auto-rotate"?: string;
                "auto-rotate-delay"?: string;
                "rotation-per-second"?: string;
                "camera-orbit"?: string;
                "interaction-prompt"?: string;
                "touch-action"?: string;
                "shadow-intensity"?: string;
                "environment-image"?: string;
                exposure?: string;
            };
        }
    }
}

// Draggable 3D model. model-viewer registers a custom element that needs the browser,
// so it is imported client-side only; until it loads, the poster image is shown.
export function ModelViewer({ src, poster, alt }: { src: string; poster?: string; alt: string }) {
    useEffect(() => {
        import("@google/model-viewer");
    }, []);

    return (
        <model-viewer
            src={src}
            poster={poster}
            alt={alt}
            camera-controls=""
            auto-rotate=""
            auto-rotate-delay="1000"
            rotation-per-second="18deg"
            camera-orbit="0deg 50deg auto"
            interaction-prompt="auto"
            touch-action="pan-y"
            shadow-intensity="1"
            environment-image="neutral"
            exposure="1.1"
            // Explicit height: model-viewer's built-in 150px default otherwise wins over aspect-ratio
            style={{ width: "100%", height: "clamp(320px, 60vw, 560px)", backgroundColor: "transparent" }}
        />
    );
}
