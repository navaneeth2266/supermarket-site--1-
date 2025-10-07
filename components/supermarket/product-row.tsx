import { ProductCard } from "./product-card"

const base = [
  { id: "1", name: "Organic Almond Milk", price: 180, unit: "1L", discount: 10 },
  { id: "2", name: "Hybrid Tomato", price: 25, unit: "500g", discount: 3 },
  { id: "3", name: "Amul Dark Chocolate 70% Cocoa", price: 180, unit: "200g", discount: 5 },
  { id: "4", name: "Broccoli", price: 50, unit: "1 Piece", discount: 10 },
  { id: "5", name: "Organic Almond Milk", price: 180, unit: "1L", discount: 10 },
  { id: "6", name: "Hybrid Tomato", price: 25, unit: "500g", discount: 3 },
]

export function ProductRow({ variant, highlight }: { variant: "recommended" | "flash"; highlight?: boolean }) {
  return (
    <div className={`rounded-2xl border ${highlight ? "bg-primary/5" : "bg-card"}`}>
      <div className="overflow-x-auto">
        <div className="grid grid-flow-col auto-cols-[68%] sm:auto-cols-[42%] md:auto-cols-[28%] lg:auto-cols-[22%] gap-3 p-3">
          {base.map((p) => (
            <ProductCard key={`${variant}-${p.id}`} p={p} />
          ))}
        </div>
      </div>
    </div>
  )
}
