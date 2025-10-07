import { Card } from "@/components/ui/card"

const groups = [
  {
    title: "Groceries & Kitchen",
    items: [
      "Dairy & Eggs",
      "Meat & Seafood",
      "Frozen Foods",
      "Pantry Staples",
      "Snacks & Sweets",
      "Beverages",
      "Breakfast Foods",
      "Small Appliances",
      "Food Storage",
    ],
  },
  {
    title: "Baby & Kids",
    items: ["Cookware", "Cutlery", "Tableware", "Kitchen Tools", "Cleaning Supplies", "Specialty Items"],
  },
]

export function CategoryGrid() {
  return (
    <section aria-labelledby="grid-title" className="space-y-6">
      {groups.map((g) => (
        <div key={g.title} className="space-y-3">
          <h3 id="grid-title" className="text-base md:text-lg font-semibold">
            {g.title}
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 lg:grid-cols-9 gap-3">
            {g.items.map((i) => (
              <Card key={i} className="rounded-xl border p-4 bg-secondary">
                <span className="text-sm font-medium">{i}</span>
              </Card>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}
