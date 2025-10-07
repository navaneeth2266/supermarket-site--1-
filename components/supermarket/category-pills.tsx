import { Card } from "@/components/ui/card"

const categories = [
  "Baby & Kids",
  "Personal Care",
  "Groceries & Kitchen",
  "Home & Living",
  "Beverages",
  "Snacks & Sweets",
  "Breakfast Foods",
  "Small Appliances",
  "Food Storage",
]

export function CategoryPills() {
  return (
    <nav aria-label="Top categories" className="overflow-x-auto">
      <ul className="flex items-center gap-3 min-w-max pb-2">
        {categories.map((c) => (
          <li key={c} className="shrink-0">
            <Card className="px-3 py-2 rounded-xl bg-card shadow-sm hover:shadow border">
              <span className="text-sm font-medium whitespace-nowrap">{c}</span>
            </Card>
          </li>
        ))}
      </ul>
    </nav>
  )
}
