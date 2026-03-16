import { cn } from "@/lib/utils"

interface PageHeaderProps {
  label?: string
  title: string
  description?: string
  className?: string
  dark?: boolean
}

export function PageHeader({ label, title, description, className }: Omit<PageHeaderProps, 'dark'>) {
  return (
    <section
      className={cn(
        "py-20 px-4 sm:px-6 lg:px-8 border-b border-border bg-surface",
        className
      )}
    >
      <div className="max-w-3xl mx-auto text-center flex flex-col gap-4">
        {label && (
          <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full w-fit mx-auto bg-primary/15 text-primary">
            {label}
          </span>
        )}
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-balance text-foreground">
          {title}
        </h1>
        {description && (
          <p className="text-lg leading-relaxed text-pretty text-muted-foreground">
            {description}
          </p>
        )}
      </div>
    </section>
  )
}
