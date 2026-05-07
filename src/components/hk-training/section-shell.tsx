import { cn } from "@/lib/cn";

interface SectionShellProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  dark?: boolean;
}

export function SectionShell({
  children,
  className,
  id,
  dark = false,
}: SectionShellProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-12 md:py-16 xl:py-20",
        dark ? "bg-background" : "bg-background-secondary",
        className
      )}
    >
      <div className="section-container">{children}</div>
    </section>
  );
}
