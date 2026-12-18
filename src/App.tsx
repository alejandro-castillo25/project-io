import { useEffect, useLayoutEffect, useRef, useState } from "react";

import {
  MediaController,
  MediaControlBar,
  MediaPlayButton,
  MediaTimeRange,
  MediaTimeDisplay,
  MediaMuteButton,
  MediaVolumeRange,
  MediaFullscreenButton,
} from "media-chrome/react";

import { Sun, Moon, Download, ExternalLink } from "lucide-react";
import {
  Play,
  Pause,
  Volume,
  Volume1,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
} from "lucide-react";

import { Button } from "./components/ui/button";
import AppBg from "./components/AppBg";

import videoUrl from "./assets/video.mp4";
import videoPoster from "./assets/poster.jpeg";
import pdfUrl from "./assets/proyecto-io.pdf";

const COOLDOWN_MS = 1500;
const ICON = "fill-none stroke-current size-5";
const BTN = "size-10 p-0 justify-center items-center rounded-md";

export type Theme = "dark" | "light";
type DownloadKey = "video" | "pdf";

function getInitialTheme(): Theme {
  const stored = localStorage.getItem("theme");
  if (stored === "dark" || stored === "light") return stored;

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function downloadFile(url: string, filename: string) {
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [cooldown, setCooldown] = useState<DownloadKey | null>(null);
  const cooldownTimer = useRef<number | null>(null);

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    return () => {
      if (cooldownTimer.current !== null)
        window.clearTimeout(cooldownTimer.current);
    };
  }, []);

  const handleDownload = (key: DownloadKey, url: string, filename: string) => {
    if (cooldown === key) return;

    downloadFile(url, filename);

    setCooldown(key);
    if (cooldownTimer.current !== null)
      window.clearTimeout(cooldownTimer.current);
    cooldownTimer.current = window.setTimeout(() => {
      setCooldown(null);
      cooldownTimer.current = null;
    }, COOLDOWN_MS);
  };

  return (
    <>
      <AppBg theme={theme} />

      <main className="flex flex-col items-center gap-12 p-4 min-h-[calc(100vh-4rem)] relative mt-16">
        <section className="w-full max-w-[640px] flex flex-col gap-2">
          <h2>Video</h2>

          <MediaController
            lang="es"
            autohide="1.5"
            // gesturesDisabled
            className="w-full aspect-video rounded-md overflow-hidden border border-border"
            style={
              {
                "--media-primary-color": "#f5f5f5",
                "--media-accent-color": "var(--primary)",
                "--media-range-bar-color": "var(--primary)",
                "--media-range-thumb-background": "var(--primary)",
                "--media-control-background": "transparent",
                "--media-control-hover-background": "rgb(255 255 255 / 0.15)",

                "--media-range-track-height": "4px",
                "--media-range-track-border-radius": "999px",
                "--media-range-thumb-width": "12px",
                "--media-range-thumb-height": "12px",
                "--media-font-family": "var(--font-sans)",
              } as React.CSSProperties
            }
          >
            <video
              slot="media"
              src={videoUrl}
              poster={videoPoster}
              loop
              playsInline
              // onClick={(e) => {
              //   const video = e.currentTarget;
              //   if (video.paused) video.play();
              //   else video.pause();
              // }}
              className="w-full h-full"
            />

            <MediaControlBar className="w-full items-center gap-1 px-2 pt-6 pb-1 bg-linear-to-t from-black/80 to-transparent">
              <MediaPlayButton className={BTN}>
                <Play slot="play" className={ICON} />
                <Pause slot="pause" className={ICON} />
              </MediaPlayButton>

              <MediaTimeDisplay showDuration className="rounded-md" />
              <MediaTimeRange className="flex-1 rounded-md" />

              <MediaMuteButton className={BTN}>
                <VolumeX slot="off" className={ICON} />
                <Volume slot="low" className={`${ICON} translate-x-1`} />
                <Volume1 slot="medium" className={`${ICON} translate-x-0.5`} />
                <Volume2 slot="high" className={ICON} />
              </MediaMuteButton>
              <MediaVolumeRange className="w-20 rounded-md" />

              <MediaFullscreenButton className={BTN}>
                <Maximize slot="enter" className={ICON} />
                <Minimize slot="exit" className={ICON} />
              </MediaFullscreenButton>
            </MediaControlBar>
          </MediaController>

          <Button
            className="self-center w-full"
            disabled={cooldown === "video"}
            onClick={() =>
              handleDownload(
                "video",
                videoUrl,
                "optimización-exportación-scz.mp4",
              )
            }
          >
            <Download />
            {cooldown === "video" ? "Descargando..." : "Descargar Video"}
          </Button>
        </section>

        <section className="w-full max-w-[640px] flex flex-col gap-2">
          <h2>Documentación</h2>

          <div className="flex flex-col justify-center gap-2">
            <Button asChild variant="outline">
              <a href={pdfUrl} target="_blank" rel="noreferrer">
                <ExternalLink />
                Ver PDF
              </a>
            </Button>

            <Button
              disabled={cooldown === "pdf"}
              onClick={() => handleDownload("pdf", pdfUrl, "proyecto-io.pdf")}
            >
              <Download />
              {cooldown === "pdf" ? "Descargando..." : "Descargar PDF"}
            </Button>
          </div>
        </section>
      </main>

      <header className="p-4 bg-card/75 backdrop-blur-xs border border-b-border h-16 w-full flex items-center fixed top-0">
        <img src="/icon.png" alt="icon" className="size-12 mr-4" />
        <h1>Flujo Máximo</h1>
        <Button
          className="ml-auto"
          variant="outline"
          size="icon"
          onClick={() =>
            setTheme((curr) => {
              const next = curr === "dark" ? "light" : "dark";
              localStorage.setItem("theme", next);
              return next;
            })
          }
        >
          {theme === "light" ? <Sun /> : <Moon />}
        </Button>
      </header>
    </>
  );
}

export default App;