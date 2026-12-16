import { packages } from "@/content/studio";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";

/** Startup engagement packages. Prices show once the client confirms them. */
export function Packages() {
  return (
    <Reveal className="grid gap-5 lg:grid-cols-3">
      {packages.map((p) => (
        <article
          key={p.id}
          data-reveal
          className={`relative flex flex-col rounded-[var(--radius)] p-8 md:p-10 ${
            p.featured ? "bg-ink text-paper" : "border border-line bg-ivory"
          }`}
          aria-labelledby={`pkg-${p.id}`}
        >
          {p.featured && (
            <span className="absolute -top-3 right-8 rotate-3 rounded-full bg-terracotta px-3 py-1 font-serif text-base italic text-ivory">
              Start here
            </span>
          )}
          <p className={`mono ${p.featured ? "text-ember" : "text-sanguine"}`}>{p.timeline}</p>
          <h3 id={`pkg-${p.id}`} className="mt-5 text-[2rem] font-semibold leading-tight tracking-[-0.035em]">
            {p.name}
          </h3>
          <p className={`mt-2 ${p.featured ? "text-paper/70" : "text-ink-soft"}`}>{p.forWho}</p>
          <p className="mt-8 text-[1.6rem] font-semibold tracking-tight">
            {p.price ?? (
              <>
                Fixed quote <span className="em">after one call</span>
              </>
            )}
          </p>
          <ul className={`mt-8 space-y-3 border-t pt-8 ${p.featured ? "border-paper/15" : "border-line"}`}>
            {p.includes.map((x) => (
              <li key={x} className="flex gap-3">
                <span aria-hidden="true" className={`mt-[0.7em] h-[1.5px] w-3 shrink-0 ${p.featured ? "bg-ember" : "bg-terracotta"}`} />
                <span className={p.featured ? "text-paper/85" : "text-ink-soft"}>{x}</span>
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-10">
            <Button href={`/contact?package=${p.id}`} variant={p.featured ? "ember" : "primary"}>
              Talk about {p.name}
            </Button>
          </div>
        </article>
      ))}
    </Reveal>
  );
}
