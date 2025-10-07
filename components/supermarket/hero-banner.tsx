import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export function HeroBanner() {
  return (
    <Card role="region" aria-label="Best Home Deals" className="rounded-2xl overflow-hidden border">
      {/* Decorative gradient background kept outside theme tokens to match reference */}
      <div
        className="p-6 md:p-10"
        style={{
          background:
            "linear-gradient(90deg, rgba(124,58,237,0.85) 0%, rgba(99,102,241,0.75) 35%, rgba(236,236,236,0.6) 100%)",
        }}
      >
        <div className="max-w-xl space-y-2">
          <h2 className="text-2xl md:text-3xl font-semibold text-white text-balance">Best Home Deals</h2>
          <p className="text-white/90 font-medium">40% OFF</p>
          <div className="pt-4">
            <Button size="sm" className="bg-primary text-primary-foreground">
              Shop now
            </Button>
          </div>
        </div>
      </div>
    </Card>
  )
}
