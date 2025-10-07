import { Navbar } from "@/components/supermarket/navbar"
import { HeroBanner } from "@/components/supermarket/hero-banner"
import { CategoryPills } from "@/components/supermarket/category-pills"
import { PromoTiles } from "@/components/supermarket/promo-tiles"
import { ProductRow } from "@/components/supermarket/product-row"
import { BrandsRow } from "@/components/supermarket/brands-row"
import { CategoryGrid } from "@/components/supermarket/category-grid"
import { Footer } from "@/components/supermarket/footer"

export default function HomePage() {
  return (
    <div className="bg-background">
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/70 border-b">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Navbar />
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 md:px-6 space-y-8 py-6 md:py-8">
        <CategoryPills />
        <HeroBanner />

        <PromoTiles />

        <section aria-labelledby="recommended-title" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 id="recommended-title" className="text-lg md:text-xl font-semibold text-foreground text-pretty">
              Recommended for you
            </h2>
            <a href="#" className="text-primary text-sm font-medium hover:underline">
              See all →
            </a>
          </div>
          <ProductRow variant="recommended" />
        </section>

        <section aria-labelledby="flash-title" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 id="flash-title" className="text-lg md:text-xl font-semibold text-foreground text-pretty">
              Flash Sale
            </h2>
            <span className="text-sm font-medium text-destructive">02h · 30m · 02s</span>
          </div>
          <ProductRow variant="flash" highlight />
        </section>

        <BrandsRow />

        <CategoryGrid />
      </main>

      <Footer />
    </div>
  )
}
