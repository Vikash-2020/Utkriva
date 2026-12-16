import { clients, stats } from "@/content/studio";
import { StatCounter } from "@/components/motion/StatCounter";
import { Reveal } from "@/components/motion/Reveal";
import { Marquee } from "@/components/motion/Marquee";
import { ChapterLabel } from "@/components/ui/Chapter";

export function Shipped() {
  return (
    <section className="relative border-y border-line bg-paper" aria-labelledby="shipped-title">
      <div className="wrap py-20 md:py-28">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <ChapterLabel n="02">Shipped, published, paid for</ChapterLabel>
            <h2 id="shipped-title" className="display h-md mt-5 max-w-[18ch]">
              Small team. <span className="em">Real</span> numbers.
            </h2>
          </div>
          <p className="max-w-sm text-ink-soft">
            A live app with real users, a peer-reviewed paper and continuous work for frontier model teams. Proof first, adjectives later.
          </p>
        </div>
        <Reveal as="dl" className="grid grid-cols-2 border-t border-line md:grid-cols-5">
          {stats.map((s) => (
            <div key={s.label} data-reveal className="flex flex-col-reverse border-b border-line py-8 pr-4 md:border-b-0 md:border-r md:pl-6 md:first:pl-0 md:last:border-r-0">
              <dt className="mono mt-3 text-ink-soft">{s.label}</dt>
              <dd className="display text-[clamp(3rem,6vw,5.5rem)] tabular-nums">
                <StatCounter value={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </Reveal>
      </div>

      <div className="border-t border-line py-8">
        <p className="sr-only">Clients include {clients.map((c) => c.name).join(", ")}.</p>
        <Marquee speed={40}>
          {clients.map((c) => (
            <span key={c.name} className="flex items-center gap-10 pr-10 text-[clamp(1.6rem,3vw,2.6rem)] font-semibold tracking-[-0.03em] text-ink/80">
              {c.name}
              <span className="text-terracotta" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
