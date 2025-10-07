import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

type Product = {
  id: string
  name: string
  price: number
  unit: string
  discount?: number
}

export function ProductCard({ p }: { p: Product }) {
  return (
    <Card className="rounded-xl p-3 border">
      <div className="flex flex-col gap-2">
        <div className="aspect-square w-full rounded-lg bg-muted" aria-hidden />
        <div className="flex items-center gap-2">
          {p.discount ? (
            <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
              {p.discount}% OFF
            </span>
          ) : null}
        </div>
        <div className="space-y-1">
          <p className="text-sm font-medium leading-5">{p.name}</p>
          <p className="text-xs text-muted-foreground">{p.unit}</p>
          <p className="text-sm font-semibold">₹{p.price}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button size="icon" variant="secondary" aria-label="Decrease quantity">
            -
          </Button>
          <span className="text-sm font-medium" aria-live="polite">
            01
          </span>
          <Button size="icon" aria-label="Increase quantity">
            +
          </Button>
          <div className="flex-1" />
          <Button size="sm">Add</Button>
        </div>
      </div>
    </Card>
  )
}
