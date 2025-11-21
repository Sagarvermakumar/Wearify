import { products, categories } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

interface CategoryPageProps {
    params: Promise<{
        category: string;
    }>;
}

export default async function CategoryPage({ params }: CategoryPageProps) {
    const { category } = await params;
    const categoryData = categories.find((c) => c.slug === category);
    const isAll = category === "all";
    const isSale = category === "sale";

    if (!categoryData && !isAll && !isSale) {
        // Optional: notFound();
    }

    let categoryProducts = products;

    if (!isAll) {
        if (isSale) {
            categoryProducts = products.filter(
                (p) => p.originalPrice && p.originalPrice > p.price
            );
        } else {
            categoryProducts = products.filter(
                (p) => p.category === category
            );
        }
    }

    const title = isAll ? "All Products" : isSale ? "Sale" : categoryData?.name || category;

    return (
        <div className="container mx-auto px-4 lg:px-8 py-12">
            {/* Page Title */}
            <div className="flex flex-col gap-4 mb-8">
                <h1 className="text-3xl font-bold capitalize">{title}</h1>
                <p className="text-muted-foreground">
                    Showing {categoryProducts.length} results
                </p>
            </div>

            {/* Layout Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

                {/* -----------------
                    STICKY SIDEBAR 
                ----------------- */}
                <div className="hidden lg:block">
                    <aside
                        className="
                            sticky 
                            top-28 
                            h-fit
                            space-y-6 
                            p-5 
                            rounded-xl 
                            border 
                            bg-sidebar 
                            shadow-sm
                        "
                    >
                        {/* Price Range */}
                        <div>
                            <h3 className="font-semibold mb-4 text-lg">Price Range</h3>
                            <div className="space-y-3">
                                <div className="flex items-center space-x-2">
                                    <Checkbox id="price-1" />
                                    <Label htmlFor="price-1">Under ₹1000</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <Checkbox id="price-2" />
                                    <Label htmlFor="price-2">₹1000 - ₹2500</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <Checkbox id="price-3" />
                                    <Label htmlFor="price-3">₹2500 - ₹5000</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <Checkbox id="price-4" />
                                    <Label htmlFor="price-4">Above ₹5000</Label>
                                </div>
                            </div>
                        </div>

                        <Separator />

                        {/* Material */}
                        <div>
                            <h3 className="font-semibold mb-4 text-lg">Material</h3>
                            <div className="space-y-3">
                                <div className="flex items-center space-x-2">
                                    <Checkbox id="mat-1" />
                                    <Label htmlFor="mat-1">Cotton</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <Checkbox id="mat-2" />
                                    <Label htmlFor="mat-2">Linen</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <Checkbox id="mat-3" />
                                    <Label htmlFor="mat-3">Silk</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <Checkbox id="mat-4" />
                                    <Label htmlFor="mat-4">Denim</Label>
                                </div>
                            </div>
                        </div>
                    </aside>
                </div>

                {/* -----------------
                    PRODUCT GRID 
                ----------------- */}
                <div className="lg:col-span-3">
                    {categoryProducts.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                            {categoryProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12 text-muted-foreground">
                            No products found in this category.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
