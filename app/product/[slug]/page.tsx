import { notFound } from "next/navigation";
import { products } from "@/data/products";
import { ProductGallery } from "@/components/ProductGallery";
import { ProductDetails } from "@/components/ProductDetails";
import { ProductCard } from "@/components/ProductCard";

interface ProductPageProps {
    params: Promise<{
        slug: string;
    }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
    const { slug } = await params;
    const product = products.find((p) => p.slug === slug);

    if (!product) {
        notFound();
    }

    const relatedProducts = products
        .filter((p) => p.category === product.category && p.id !== product.id)
        .slice(0, 4);

    return (
        <div className="container mx-auto px-4 lg:px-8 py-12">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 mb-16">
                <ProductGallery images={product.images} productName={product.name} />
                <ProductDetails product={product} />
            </div>

            {relatedProducts.length > 0 && (
                <div className="space-y-8">
                    <h2 className="text-2xl font-bold">Related Products</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {relatedProducts.map((relatedProduct) => (
                            <ProductCard key={relatedProduct.id} product={relatedProduct} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export function generateStaticParams() {
    return products.map((product) => ({
        slug: product.slug,
    }));
}
