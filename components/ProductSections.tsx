import Link from "next/link";
import Image from "next/image";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/products";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function PopularProductsSection() {
    const popularProducts = products.filter((p) => p?.isBestSeller).slice(0, 4);

    return (
        <section className="py-16 container mx-auto px-4 lg:px-8">
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold">Popular Products</h2>
                <Button variant="link" asChild className="text-primary">
                    <Link href="/products/all" className="flex items-center gap-2">
                        View All <ArrowRight className="h-4 w-4" />
                    </Link>
                </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {popularProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </section>
    );
}

export function NewArrivalsSection() {
    const newProducts = products.filter((p) => p?.isNew).slice(0, 4);

    return (
        <section className="py-16 bg-zinc-50 dark:bg-zinc-900/50">
            <div className="container mx-auto px-4 lg:px-8">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-3xl font-bold">New Arrivals</h2>
                    <Button variant="link" asChild className="text-primary">
                        <Link href="/products/all" className="flex items-center gap-2">
                            View All <ArrowRight className="h-4 w-4" />
                        </Link>
                    </Button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {newProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
}

export function CollectionsSection() {
    const collections = [
        {
            name: "Summer Collection",
            image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&q=80",
            link: "/products/summer",
        },
        {
            name: "Festive Wear",
            image: "https://images.unsplash.com/photo-1741877532289-53f72afa52c9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGZhc3RpdmFsfGVufDB8fDB8fHww",
            link: "/products/ethnic",
        },
        {
            name: "Formal Edit",
            image: "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=800&q=80",
            link: "/products/formal",
        },
    ];

    return (
        <section className="py-16 container mx-auto px-4 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12">Curated Collections</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {collections.map((collection) => (
                    <Link key={collection.name} href={collection.link} className="group relative h-[400px] overflow-hidden rounded-lg shadow-md">
                        <Image
                            src={collection.image}
                            alt={collection.name}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                        <div className="absolute bottom-8 left-8">
                            <h3 className="text-2xl font-bold text-white mb-2">{collection.name}</h3>
                            <span className="text-white/90 flex items-center gap-2 group-hover:underline">
                                Explore <ArrowRight className="h-4 w-4" />
                            </span>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}
