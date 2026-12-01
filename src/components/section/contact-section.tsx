"use client";
import { useState } from "react";
import { Check, Copy, ExternalLink } from "lucide-react";
import { DiscordIcon, GithubIcon } from "@/components/ui/svgs/brand";
import { DATA } from "@/data/resume";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const discord: string = DATA.discord;
  const github = DATA.contact.social.GitHub.url;
  const githubId = github.replace(/^https?:\/\/(www\.)?github\.com\//, "");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(discord);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* 복사가 막힌 환경이면 그냥 무시 */
    }
  };

  const row =
    "flex items-center gap-4 rounded-xl border bg-background/70 px-5 py-4 transition-colors";

  return (
    <div className="flex flex-col gap-6 rounded-2xl border bg-card/80 p-7 shadow-[0_12px_40px_-12px_rgba(33,31,54,0.18)] backdrop-blur-sm sm:p-9">
      <div className="flex flex-col gap-2">
        <span className="text-[13px] font-bold tracking-[0.2em] text-muted-foreground">CONTACT</span>
        <h2 className="font-serif text-3xl font-black tracking-tight break-keep sm:text-4xl">같이 게임해요</h2>
        <p className="text-muted-foreground break-keep">
          같이 할 게임이 있으면 디스코드로 편하게 연락 주세요.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {discord ? (
          <button type="button" onClick={copy} className={row + " cursor-pointer text-left hover:bg-muted"}>
            <DiscordIcon className="size-7 shrink-0" />
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="text-xs text-muted-foreground">Discord</span>
              <span className="truncate font-semibold">{discord}</span>
            </div>
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground" aria-live="polite">
              {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
              {copied ? "복사됨" : "아이디 복사"}
            </span>
          </button>
        ) : null}

        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className={row + " hover:bg-muted"}
        >
          <GithubIcon className="size-7 shrink-0" />
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="text-xs text-muted-foreground">GitHub</span>
            <span className="truncate font-semibold">{githubId}</span>
          </div>
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <ExternalLink className="size-4" />
            방문하기
          </span>
        </a>
      </div>
    </div>
  );
}
