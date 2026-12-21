import { useMemo, useState } from "react";
import { Search, PackageSearch } from "lucide-react";
import PageHero from "../components/PageHero";
import ProductCard from "../components/ProductCard";
import CtaBand from "../components/CtaBand";
import { productCategories, products } from "../data/products";
import { useSeo } from "../lib/useSeo";

export default function Products() {
  useSeo(
    "Poultry Products | Fresh Eggs, Chickens & Turkeys in Ado-Ekiti | White Eagle",
    "Fresh eggs, live chickens, turkeys and other poultry products from White Eagle Agricultural Services in Ado-Ekiti, Ekiti State. Call or WhatsApp to enquire.",
  );
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        (!q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)),
    );
  }, [category, query]);

  return (
    <>
      <PageHero eyebrow="Our Products" title="Poultry products from White Eagle." text="Fresh eggs, live chickens, turkeys and other poultry products. Call or WhatsApp us to confirm availability." />
      <section className="section">
        <div className="container-x">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
              {["All", ...productCategories].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  aria-pressed={category === c}
                  className={`min-h-[44px] rounded-full border px-4 text-sm font-medium transition ${category === c ? "border-forest-700 bg-forest-700 text-white" : "border-forest-900/15 text-charcoal-800 hover:border-forest-700"}`}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="relative w-full lg:max-w-xs">
              <label htmlFor="product-search" className="sr-only">Search products</label>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-700/60" aria-hidden="true" />
              <input id="product-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products…" className="input pl-11" />
            </div>
          </div>

          <p className="mt-6 text-sm text-charcoal-700" role="status" aria-live="polite">
            Showing {filtered.length} of {products.length} products
          </p>

          {filtered.length > 0 ? (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <div className="mt-10 rounded-3xl border border-dashed border-forest-900/20 p-12 text-center">
              <PackageSearch className="mx-auto h-10 w-10 text-forest-500" aria-hidden="true" />
              <h2 className="mt-4 text-xl font-semibold">No products match your search</h2>
              <p className="mt-1 text-sm text-charcoal-700">Try a different word or category.</p>
              <button type="button" className="btn-outline mt-5" onClick={() => { setQuery(""); setCategory("All"); }}>Clear filters</button>
            </div>
          )}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
