"use client";

import Link from "next/link";
import Image from "next/image";
import { categories } from "@/data/products";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";

export function CategorySection() {
    return (
        <section className="py-16 bg-zinc-50 dark:bg-zinc-900/50">
            <div className="container mx-auto px-4 lg:px-8">
                <h2 className="text-3xl font-bold text-center mb-12">Shop by Category</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                    {categories.map((category) => (
                        <CategoryItem key={category.id} category={category} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function CategoryItem({ category }: { category: typeof categories[0] }) {
    const [imgSrc, setImgSrc] = useState(category.image);

    return (
        <Link href={`/products/${category.slug}`} className="group">
            <Card className="overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300 bg-white dark:bg-zinc-800">
                <CardContent className="p-0 relative aspect-square">
                    <Image
                        src={imgSrc}
                        alt={category.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        onError={() => setImgSrc("https://images.unsplash.com/photo-1560769629-975e13f0c470?w=800&q=80")}
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <h3 className="text-white text-xl font-bold tracking-wider uppercase drop-shadow-md">
                            {category.name}
                        </h3>
                    </div>
                </CardContent>
            </Card>
        </Link>
    );
}
