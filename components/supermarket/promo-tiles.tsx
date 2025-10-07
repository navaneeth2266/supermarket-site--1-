import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const promos = [
  { title: "Essential Focus", cta: "Order Now", color: "bg-secondary" },
  { title: "Daily Saver", cta: "Order Now", color: "bg-accent" },
  { title: "Must-Have", cta: "Order Now", color: "bg-card" },
  { title: "Best Value", cta: "Order Now", color: "bg-accent" },
  { title: "Trending Now", cta: "Order Now", color: "bg-destructive/10" },
]

export function PromoTiles() {
  return (
    <section aria-label="Promotions" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
      {promos.map((p) => (
        <Card key={p.title} className={`rounded-xl border p-4 ${p.color}`}>
          <div className="flex flex-col gap-2">
            <h3 className="text-sm font-semibold text-foreground text-pretty">{p.title}</h3>
            <Button size="sm" variant="secondary" className="self-start">
              {p.cta}
            </Button>
          </div>
        </Card>
      ))}
    </section>
  )
}
