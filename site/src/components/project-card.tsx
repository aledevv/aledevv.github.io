/* eslint-disable @next/next/no-img-element */
import { Badge } from "@/components/ui/badge";
import { ProjectVideo } from "@/components/project-video";
import { cn } from "@/lib/utils";
import type { Media, Project } from "@/data/resume";

function ProjectMedia({ src, alt, contain, large }: Media) {
  const className = cn(
    "w-full min-w-0 bg-muted",
    // A large one fills the card, whole, in 16:9
    large ? "aspect-video" : "h-52 sm:flex-1",
    contain ? "object-contain bg-white" : "object-cover"
  );
  return src.endsWith(".mp4") ? (
    <ProjectVideo src={src} alt={alt} className={className} />
  ) : (
    <img src={src} alt={alt} className={className} />
  );
}

export function ProjectCard({ title, description, dates, technologies, media, links, wide }: Project) {
  return (
    <article className="flex flex-col h-full border border-border rounded-xl overflow-hidden">
      <div className={cn("flex shrink-0 border-b border-border", wide && "flex-col sm:flex-row",
        wide && !media[0].large && "sm:[&>*]:h-64")}>
        {media.map((item) => (
          <ProjectMedia key={item.src} {...item} />
        ))}
      </div>
      <div className="p-6 flex flex-col gap-3 flex-1">
        <div className="flex flex-col gap-1">
          <h3 className="font-semibold">{title}</h3>
          <p className="text-xs text-muted-foreground">{dates}</p>
        </div>
        <p className="text-sm flex-1 text-pretty leading-relaxed text-muted-foreground">{description}</p>
        <div className="flex flex-wrap gap-1">
          {technologies.map((name) => (
            <Badge key={name} className="text-[11px] font-medium border border-border h-6 w-fit px-2" variant="outline">
              {name}
            </Badge>
          ))}
        </div>
        {links && (
          <div className="flex flex-wrap gap-2 pt-1">
            {links.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                <Badge className="flex items-center gap-1.5 h-8 px-3 text-xs">
                  {link.icon}
                  {link.type}
                </Badge>
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
