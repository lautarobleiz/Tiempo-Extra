import { cn } from "cn"
import { LoaderIcon } from "lucide-react"
import { TextShimmer } from "./text-shimmer"

function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <>
      <LoaderIcon data-slot="spinner" role="status" aria-label="Loading" className={cn("size-6 animate-spin", className)} {...props} />
      <span className="text-rotate">
        <TextShimmer duration={1.6}>Cargando...</TextShimmer>
      </span>
    </>
  )
}

export { Spinner }
