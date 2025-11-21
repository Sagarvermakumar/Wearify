"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
    images: string[];
    productName: string;
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
    const [selectedImage, setSelectedImage] = useState(images[0]);

    return (
        <div className="flex flex-col gap-4">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-gray-100">
                <Image
                    src={selectedImage}
                    alt={productName}
                    fill
                    className="object-cover"
                    priority
                    onError={() => setSelectedImage("https://images.unsplash.com/photo-1560769629-975e13f0c470?w=800&q=80")}
                />
            </div>
            <div className="flex gap-4 overflow-auto pb-2">
                {images.map((image, index) => (
                    <button
                        key={index}
                        onClick={() => setSelectedImage(image)}
                        className={cn(
                            "relative aspect-square w-20 flex-shrink-0 overflow-hidden rounded-md border-2",
                            selectedImage === image ? "border-black" : "border-transparent"
                        )}
                    >
                        <Image
                            src={image}
                            alt={`${productName} thumbnail ${index + 1}`}
                            fill
                            className="object-cover"
                            onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.src = "https://images.unsplash.com/photo-1560769629-975e13f0c470?w=800&q=80";
                            }}
                        />
                    </button>
                ))}
            </div>
        </div>
    );
}
