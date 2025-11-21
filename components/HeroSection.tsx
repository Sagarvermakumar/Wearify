import Link from "next/link";
import { Button } from "@/components/ui/button";

export function HeroSection() {
    return (
        <section className="relative h-[600px] w-full overflow-hidden">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=80')",
                }}
            >
                <div className="absolute inset-0 bg-black/40 dark:bg-black/60" />
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 lg:px-8 relative flex h-full flex-col items-center justify-center text-center text-white">
                <h1 className="mb-4 text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl drop-shadow-lg">
                    Elevate Your Style
                </h1>
                <p className="mb-8 max-w-2xl text-lg sm:text-xl text-zinc-200 drop-shadow-md">
                    Discover the latest trends in fashion. Premium quality clothing for men, women, and kids.
                </p>
                <div className="flex flex-col gap-4 sm:flex-row">
                    <Button size="lg" className="bg-white text-black hover:bg-zinc-200 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800" asChild>
                        <Link href="/products/women">Shop Women</Link>
                    </Button>
                    <Button
                        size="lg"
                        variant="outline"
                        className="border-white text-white hover:bg-white hover:text-black bg-transparent"
                        asChild
                    >
                        <Link href="/products/men">Shop Men</Link>
                    </Button>
                </div>
            </div>
        </section>
    );
}
