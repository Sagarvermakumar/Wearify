"use client";

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Product } from "@/data/products";
import { useState } from "react";

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const [imgSrc, setImgSrc] = useState(product.images[0]);

    return (
        <Card className="group overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300 bg-white dark:bg-zinc-800">
            <CardContent className="p-0 relative aspect-[3/4] overflow-hidden bg-gray-100 dark:bg-zinc-700">
                <Link href={`/product/${product.slug}`}>
                    <Image
                        src={imgSrc}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        onError={() => setImgSrc("https://images.unsplash.com/photo-1560769629-975e13f0c470?w=800&q=80")} // Fallback image
                    />
                    {product.isNew && (
                        <span className="absolute top-2 left-2 bg-black text-white text-xs font-bold px-2 py-1 uppercase tracking-wider dark:bg-white dark:text-black">
                            New
                        </span>
                    )}
                    {product.isBestSeller && (
                        <span className="absolute top-2 right-2 bg-yellow-400 text-black text-xs font-bold px-2 py-1 uppercase tracking-wider">
                            Best Seller
                        </span>
                    )}
                </Link>
                <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                    <WhatsAppButton
                        variant="icon"
                        productName={product.name}
                        productCategory={product.category}
                        imageUrl={product.images[0]}
                        currentUrl={`${process.env.NEXT_PUBLIC_SITE_URL || ""}/product/${product.slug}`}
                    />
                </div>
            </CardContent>
            <CardFooter className="flex flex-col items-start p-4 gap-1">
                <div className="flex justify-between w-full items-start">
                    <div className="text-xs text-muted-foreground uppercase tracking-wide">
                        {product.category}
                    </div>
                    {product.rating && (
                        <div className="text-xs font-medium flex items-center gap-1 text-amber-500">
                            ★ {product.rating}
                        </div>
                    )}
                </div>
                <Link
                    href={`/product/${product.slug}`}
                    className="font-semibold text-base hover:underline line-clamp-1 text-zinc-900 dark:text-zinc-100"
                >
                    {product.name}
                </Link>
                <div className="flex items-center gap-2 mt-1">
                    <span className="font-bold text-lg text-zinc-900 dark:text-zinc-100">₹{product.price.toLocaleString()}</span>
                    {product.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                            ₹{product.originalPrice.toLocaleString()}
                        </span>
                    )}
                    {product.originalPrice && (
                        <span className="text-xs text-red-500 font-medium">
                            {Math.round(
                                ((product.originalPrice - product.price) / product.originalPrice) * 100
                            )}
                            % OFF
                        </span>
                    )}
                </div>
            </CardFooter>
        </Card>
    );
}
