import { cn } from "@/lib/utils";

export function SectionEyebrow({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <p
        className={cn("flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent", 
            className
        )}
        >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            {children}
        </p>
    );
}