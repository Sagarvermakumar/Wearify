"use client";

import { Product } from "@/data/products";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Truck, ShieldCheck, Ruler } from "lucide-react";

interface ProductDetailsProps {
    product: Product;
}

export function ProductDetails({ product }: ProductDetailsProps) {
    return (
        <div className="flex flex-col gap-6">
            <div>
                <div className="mb-2 flex items-center gap-2">
                    <Badge variant="secondary" className="uppercase">
                        {product.category}
                    </Badge>
                    {product.isNew && <Badge className="bg-black text-white dark:bg-white dark:text-black">New Arrival</Badge>}
                    {product.isBestSeller && (
                        <Badge className="bg-yellow-400 text-black hover:bg-yellow-500">Best Seller</Badge>
                    )}
                </div>
                <h1 className="text-3xl font-bold md:text-4xl">{product.name}</h1>
                <div className="mt-4 flex items-end gap-4">
                    <span className="text-3xl font-bold">₹{product.price.toLocaleString()}</span>
                    {product.originalPrice && (
                        <>
                            <span className="text-xl text-muted-foreground line-through">
                                ₹{product.originalPrice.toLocaleString()}
                            </span>
                            <span className="text-lg font-medium text-green-600">
                                {Math.round(
                                    ((product.originalPrice - product.price) / product.originalPrice) * 100
                                )}
                                % OFF
                            </span>
                        </>
                    )}
                </div>
            </div>

            <Separator />

            <div className="space-y-4">
                <h3 className="font-semibold">Select Size</h3>
                <div className="flex flex-wrap gap-3">
                    {product.sizes.map((size) => (
                        <div
                            key={size}
                            className="flex h-10 w-10 items-center justify-center rounded-md border border-zinc-200 bg-white text-sm font-medium hover:border-black hover:bg-zinc-50 cursor-pointer transition-colors dark:bg-zinc-800 dark:border-zinc-700 dark:hover:border-zinc-500 dark:hover:bg-zinc-700"
                        >
                            {size}
                        </div>
                    ))}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Ruler className="h-4 w-4" />
                    <span>Size Guide</span>
                </div>
            </div>

            <div className="space-y-4">
                <WhatsAppButton
                    size="lg"
                    className="w-full md:w-auto text-lg py-6"
                    productName={product.name}
                    productCategory={product.category}
                    imageUrl={product.images[0]}
                />
                <p className="text-sm text-muted-foreground text-center md:text-left">
                    Click to chat with us on WhatsApp for orders and inquiries.
                </p>
            </div>

            <Separator />

            <div className="space-y-4">
                <h3 className="font-semibold">Product Description</h3>
                <p className="text-muted-foreground leading-relaxed">{product.description}</p>
            </div>

            <div className="space-y-4">
                <h3 className="font-semibold">Features & Material</h3>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                    <li>Material: {product.material}</li>
                    {product.features.map((feature, index) => (
                        <li key={index}>{feature}</li>
                    ))}
                </ul>
            </div>

            <div className="grid grid-cols-2 gap-4 rounded-lg border p-4 bg-zinc-50 dark:bg-zinc-900/50 dark:border-zinc-800">
                <div className="flex items-start gap-3">
                    <Truck className="h-5 w-5 mt-0.5 text-zinc-600 dark:text-zinc-400" />
                    <div>
                        <h4 className="font-medium text-sm">Fast Delivery</h4>
                        <p className="text-xs text-muted-foreground">Ships within 24 hours</p>
                    </div>
                </div>
                <div className="flex items-start gap-3">
                    <ShieldCheck className="h-5 w-5 mt-0.5 text-zinc-600 dark:text-zinc-400" />
                    <div>
                        <h4 className="font-medium text-sm">Quality Guarantee</h4>
                        <p className="text-xs text-muted-foreground">Verified premium quality</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
