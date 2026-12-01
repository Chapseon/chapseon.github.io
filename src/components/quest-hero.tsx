/* eslint-disable @next/next/no-img-element */
import BlurFade from "@/components/magicui/blur-fade";
import { DATA } from "@/data/resume";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
const DELAY = 0.04;

/**
 * 첫 화면: RPG 퀘스트 로그.
 * 왼쪽 종이 의뢰서에 제목과 소개, 오른쪽에 자주 하는 게임을 의뢰 목록처럼 보여 줍니다.
 */
export function QuestHero() {
  return (
    <div className="relative z-10 mx-auto flex min-h-full w-full max-w-5xl flex-col items-stretch justify-center gap-8 px-6 py-16 md:flex-row md:items-center md:gap-10">
      {/* 의뢰서 */}
      <BlurFade delay={DELAY} className="md:w-[400px] md:shrink-0">
        <div className="relative flex flex-col gap-3.5 rounded-md bg-[#eaddc8] px-8 py-9 text-[#261f2d] shadow-[0_20px_40px_rgba(0,0,0,.4)] sm:px-9 sm:py-10">
          <div
            aria-hidden
            className="absolute -top-2 right-10 h-[70px] w-[26px] bg-[#c99464] [clip-path:polygon(0_0,100%_0,100%_100%,50%_80%,0_100%)]"
          />
          <span className="text-[13px] font-bold tracking-[0.2em] text-[#7a5c49]">QUEST LOG</span>
          <h1 className="font-serif text-[42px] font-black leading-[1.15] break-keep sm:text-[50px]">
            {DATA.heroTitle}
          </h1>
          <p className="text-[15px] text-[#5e4b55]">의뢰인 · {DATA.heroSub}</p>
          <div className="my-2 h-px bg-[#c9b9a2]" />
          <p className="text-sm leading-[1.7] text-[#4a3d48] break-keep">{DATA.questIntro}</p>
          <a
            href="#contact"
            className="mt-3 inline-flex h-11 items-center self-start rounded-md bg-[#261f2d] px-5 font-bold text-[#eaddc8] transition-colors hover:bg-[#3a2f44] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#261f2d]"
          >
            의뢰 수락 · 디스코드
          </a>
        </div>
      </BlurFade>

      {/* 의뢰 목록 */}
      <div className="flex flex-1 flex-col justify-center gap-4 text-[#eaddc8]">
        <BlurFade delay={DELAY * 2}>
          <span className="text-[13px] font-bold tracking-[0.2em] text-[#b4cda6]">
            진행 가능한 의뢰 {DATA.games.length}
          </span>
        </BlurFade>
        {DATA.games.map((game, i) => {
          const main = i === 0;
          return (
            <BlurFade key={game.name} delay={DELAY * (3 + i)}>
              <a
                href="#contact"
                className={
                  "group flex items-center gap-4 rounded-lg p-3 transition-colors sm:gap-5 " +
                  (main
                    ? "border border-[#b4cda6] bg-[#eaddc8]/10 hover:bg-[#eaddc8]/15"
                    : "border border-[#5a4a5e] bg-[#eaddc8]/5 hover:border-[#b4cda6]/70 hover:bg-[#eaddc8]/10")
                }
              >
                <div className="h-[72px] w-[128px] shrink-0 overflow-hidden rounded sm:h-[90px] sm:w-[170px]">
                  <img
                    src={base + game.image}
                    alt=""
                    className="h-full w-full object-cover object-[70%_center] transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex min-w-0 flex-col gap-1.5">
                  <span className="font-serif text-lg font-bold sm:text-xl">{game.name}</span>
                  <span className={"text-[13px] break-keep " + (main ? "text-[#b4cda6]" : "text-[#b3a5ab]")}>
                    {main ? "◆ " : "◇ "}
                    {game.quote}
                  </span>
                </div>
              </a>
            </BlurFade>
          );
        })}
      </div>
    </div>
  );
}
