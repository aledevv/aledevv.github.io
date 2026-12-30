import { LeafBranches } from "@/components/leaf-branches";
import { DATA } from "@/data/resume";

export default function ContactSection() {
  return (
    <div className="border rounded-xl px-4 py-10 sm:px-10 relative">
      <div className="absolute -top-4 border bg-primary z-10 rounded-xl px-4 py-1 left-1/2 -translate-x-1/2">
        <span className="text-background text-sm font-medium">Contact</span>
      </div>
      <LeafBranches stem={false} className="absolute inset-0 rounded-xl overflow-hidden leaf-fade" />
      <div className="relative flex flex-col items-center gap-4 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
          Get in Touch
        </h2>
        <p className="mx-auto max-w-lg text-muted-foreground text-balance">
          Write to me at{" "}
          <a
            href={`mailto:${DATA.contact.email}`}
            className="text-foreground font-medium underline decoration-leaf decoration-2 underline-offset-4"
          >
            {DATA.contact.email}
          </a>
          .
        </p>
        <ul className="flex justify-center gap-1.5 sm:gap-2">
          {Object.entries(DATA.contact.social).map(([name, { url, icon: Icon }]) => (
            <li key={name}>
              <a
                href={url}
                {...(url.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="flex h-11 items-center gap-1.5 rounded-full border bg-card px-3 text-sm max-[389px]:px-2 max-[389px]:text-xs sm:gap-2 sm:px-4 font-medium shadow-sm transition hover:bg-primary hover:text-primary-foreground active:scale-95"
              >
                <Icon className="size-4 sm:size-4.5" aria-hidden />
                {name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

