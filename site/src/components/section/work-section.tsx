/* eslint-disable @next/next/no-img-element */
import { DATA } from "@/data/resume";

// Everything in sight: people skim, nobody opens a closed entry
export default function WorkSection() {
  return (
    <ul className="grid gap-7">
      {DATA.work.map((work) => (
        <li key={work.company} className="flex items-start gap-x-3">
          <img
            src={work.logoUrl}
            alt=""
            className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border overflow-hidden object-contain flex-none"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-x-3">
              <div className="flex flex-col gap-0.5 min-w-0">
                <h3 className="font-semibold leading-none">{work.company}</h3>
                <p className="text-sm text-muted-foreground">{work.title}</p>
              </div>
              <p className="flex-none text-right text-xs tabular-nums text-muted-foreground">
                {work.start} - {work.end ?? "Present"}
              </p>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground text-pretty">{work.description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
