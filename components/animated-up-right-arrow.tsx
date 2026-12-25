import { ArrowUpRight } from "lucide-react";

export default function AnimatedUpRightArrow() {
  return (
    <span
      aria-hidden="true"
      className="relative ml-0.5 inline-flex h-3.5 w-3.5 items-center justify-center overflow-hidden text-muted-foreground transition-colors duration-300 group-hover:text-foreground"
    >
      <ArrowUpRight className="h-3.5 w-3.5 transition-all duration-300 group-hover:translate-x-3.5 group-hover:-translate-y-3.5 group-hover:opacity-0" />
      <ArrowUpRight className="absolute h-3.5 w-3.5 -translate-x-3.5 translate-y-3.5 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
    </span>
  )
}