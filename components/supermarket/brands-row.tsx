import { Card } from "@/components/ui/card"

const brands = ["Amul", "Nestlé", "Mother Dairy", "Parag", "Mother Dairy", "Parag"]

export function BrandsRow() {
  return (
    <section aria-labelledby="brands-title" className="space-y-4">
      <h2 id="brands-title" className="text-lg md:text-xl font-semibold">
        Top Brands
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
        {brands.map((b, i) => (
          <Card key={`${b}-${i}`} className="rounded-xl p-6 text-center border bg-card">
            <span className="text-sm font-semibold">{b}</span>
          </Card>
        ))}
      </div>
    </section>
  )
}
