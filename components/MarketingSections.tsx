"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Truck, RefreshCw, ShieldCheck, Star } from "lucide-react";
import Link from "next/link";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";

export function SpecialOffersSection() {
    return (
        <section className="py-16 bg-zinc-900 text-white dark:bg-zinc-950">
            <div className="container mx-auto px-4 lg:px-8 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Special Season Sale</h2>
                <p className="text-xl text-zinc-300 mb-8">Get up to 50% off on selected items</p>
                <div className="bg-white/10 backdrop-blur-sm inline-block px-6 py-3 rounded-lg border border-white/20 mb-8">
                    <span className="text-sm uppercase tracking-wider text-zinc-300 block mb-1">Use Coupon Code</span>
                    <span className="text-2xl font-mono font-bold tracking-widest">SALE50</span>
                </div>
                <div>
                    <Button size="lg" className="bg-white text-black hover:bg-zinc-200" asChild>
                        <Link href="/products/sale">Shop Sale</Link>
                    </Button>
                </div>
            </div>
        </section>
    );
}

export function TestimonialsSection() {
    const plugin = useRef(
        Autoplay({ delay: 4000, stopOnInteraction: true })
    );

    const reviews = [
        {
            name: "Priya Sharma",
            text: "Absolutely love the quality of the fabrics. The delivery was super fast too!",
            rating: 5,
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
        },
        {
            name: "Rahul Verma",
            text: "Great collection for men. The linen shirts are my favorite.",
            rating: 5,
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
        },
        {
            name: "Sneha Gupta",
            text: "The ethnic wear collection is stunning. Perfect for my sister's wedding.",
            rating: 4,
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80",
        },
        {
            name: "Vikram Singh",
            text: "Excellent customer service. They helped me pick the right size via WhatsApp.",
            rating: 5,
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80",
        },
        {
            name: "Anjali Mehta",
            text: "Beautiful dresses and very comfortable material. Will shop again!",
            rating: 5,
            image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&q=80",
        },
    ];

    return (
        <section className="py-16 bg-zinc-50 dark:bg-zinc-900/50">
            <div className="container mx-auto px-4 lg:px-8">
                <h2 className="text-3xl font-bold text-center mb-12">What Our Customers Say</h2>
                <Carousel
                    plugins={[plugin.current]}
                    className="w-full max-w-4xl mx-auto"
                    onMouseEnter={plugin.current.stop}
                    onMouseLeave={plugin.current.reset}
                >
                    <CarouselContent>
                        {reviews.map((review, index) => (
                            <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 pl-4">
                                <div className="p-1">
                                    <Card className="border-none shadow-sm bg-white dark:bg-zinc-800 h-full">
                                        <CardContent className="flex flex-col items-center p-6 text-center h-full justify-between">
                                            <div className="mb-4 relative h-16 w-16 overflow-hidden rounded-full border-2 border-zinc-100 dark:border-zinc-700">
                                                <Image
                                                    src={review.image}
                                                    alt={review.name}
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                            <p className="text-zinc-600 dark:text-zinc-300 mb-4 italic text-sm">&quot;{review.text}&quot;</p>
                                            <div>
                                                <div className="flex justify-center gap-1 mb-2 text-amber-500">
                                                    {[...Array(5)].map((_, i) => (
                                                        <Star
                                                            key={i}
                                                            className={`h-3 w-3 ${i < review.rating ? "fill-current" : "text-gray-300 dark:text-zinc-600"}`}
                                                        />
                                                    ))}
                                                </div>
                                                <p className="font-semibold text-sm">{review.name}</p>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious className="hidden md:flex" />
                    <CarouselNext className="hidden md:flex" />
                </Carousel>
            </div>
        </section>
    );
}

export function WhyShopWithUsSection() {
    const features = [
        {
            icon: Truck,
            title: "Fast Delivery",
            description: "We deliver within 3-5 business days across India.",
        },
        {
            icon: RefreshCw,
            title: "Easy Returns",
            description: "7-day easy return policy for all products.",
        },
        {
            icon: ShieldCheck,
            title: "Premium Quality",
            description: "We ensure the best quality fabrics and stitching.",
        },
    ];

    return (
        <section className="py-16 container mx-auto px-4 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12">Why Shop With Us</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {features.map((feature, idx) => (
                    <div key={idx} className="text-center p-6 rounded-lg border bg-zinc-50/50 dark:bg-zinc-900/50 dark:border-zinc-800">
                        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-black mb-4">
                            <feature.icon className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                        <p className="text-zinc-600 dark:text-zinc-400">{feature.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
