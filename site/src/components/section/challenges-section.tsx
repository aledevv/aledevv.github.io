/* eslint-disable @next/next/no-img-element */
import { Badge } from "@/components/ui/badge";
import { Github } from "@/components/tool-logos";
import { DATA } from "@/data/resume";
import { Timeline, TimelineItem, TimelineConnectItem } from "@/components/timeline";

export default function ChallengesSection() {
  return (
    <div className="overflow-hidden">
      <div className="flex min-h-0 flex-col gap-y-8 w-full">
        <div className="flex flex-col gap-y-4 items-center justify-center">
          <div className="flex items-center w-full">
            <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
            <div className="border bg-primary z-10 rounded-xl px-4 py-1">
              <span className="text-background text-sm font-medium">Challenges</span>
            </div>
            <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
          </div>
          <div className="flex flex-col gap-y-3 items-center justify-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Built with a team</h2>
          </div>
        </div>
        <Timeline>
          {DATA.challenges.map((challenge) => (
            <TimelineItem key={challenge.title + challenge.dates} className="w-full flex items-start justify-between gap-10">
              <TimelineConnectItem className="flex items-start justify-center">
                {challenge.image ? (
                  <img
                    src={challenge.image}
                    alt={challenge.title}
                    className="size-10 bg-white z-10 shrink-0 overflow-hidden p-1 border rounded-full shadow ring-2 ring-border object-contain flex-none"
                  />
                ) : (
                  <div className="size-10 bg-card z-10 shrink-0 overflow-hidden p-1 border rounded-full shadow ring-2 ring-border flex-none" />
                )}
              </TimelineConnectItem>
              <div className="flex flex-1 flex-col justify-start gap-2 min-w-0">
                {challenge.dates && (
                  <time className="text-xs text-muted-foreground">{challenge.dates}</time>
                )}
                {challenge.title && (
                  <h3 className="font-semibold leading-tight flex flex-wrap items-center gap-2">{challenge.title}{challenge.result && <Badge className="bg-leaf text-background hover:bg-leaf">{challenge.result}</Badge>}</h3>
                )}
                {challenge.location && (
                  <p className="text-sm text-muted-foreground">{challenge.location}</p>
                )}
                {challenge.description && (
                  <p className="text-sm text-muted-foreground leading-relaxed wrap-break-word">
                    {challenge.description}
                  </p>
                )}
                {challenge.href && (
                  <a href={challenge.href} target="_blank" rel="noopener noreferrer" className="w-fit">
                    <Badge className="h-8 gap-1.5 px-3 text-xs"><Github className="size-3.5" />Code</Badge>
                  </a>
                )}
              </div>
            </TimelineItem>
          ))}
        </Timeline>
      </div>
    </div>
  );
}
