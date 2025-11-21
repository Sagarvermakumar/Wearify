import { products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

interface SearchPageProps {
    searchParams: Promise<{
        q?: string;
    }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
    const { q } = await searchParams;
    const query = q?.toLowerCase() || "";

    const searchResults = products.filter(
        (p) =>
            p.name.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query) ||
            p.category.toLowerCase().includes(query)
    );

    return (
        <div className="container mx-auto px-4 lg:px-8 py-12">
            <h1 className="text-3xl font-bold mb-8">
                Search Results for &quot;{q || "..."}&quot;
            </h1>
            {searchResults.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {searchResults.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-12 text-muted-foreground">
                    No products found matching your search.
                </div>
            )}
        </div>
    );
}
