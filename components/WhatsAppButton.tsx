"use client";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { MessageCircle } from "lucide-react";

interface WhatsAppButtonProps {
    productName?: string;
    productCategory?: string;
    currentUrl?: string;
    imageUrl?: string;
    variant?: "default" | "outline" | "secondary" | "ghost" | "link" | "icon";
    size?: "default" | "sm" | "lg" | "icon";
    className?: string;
    text?: string;
}

export function WhatsAppButton({
    productName,
    productCategory,
    currentUrl,
    imageUrl,
    variant = "default",
    size = "default",
    className,
    text = "Inquire on WhatsApp",
}: WhatsAppButtonProps) {
    const handleWhatsAppClick = () => {
        const message = `Hello, I’m interested in this product:
• Product Name: ${productName || "General Inquiry"}
• Category: ${productCategory || "N/A"}
• Product ref: ${currentUrl || window.location.href}
• Image: ${imageUrl || "N/A"}
• User Name / Number: `;

        const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
            message
        )}`;
        window.open(whatsappUrl, "_blank");
    };

    if (variant === "icon") {
        return (
            <Button
                variant="outline"
                size="icon"
                className={`rounded-full bg-green-500 text-white hover:bg-green-600 hover:text-white border-none ${className}`}
                onClick={handleWhatsAppClick}
                aria-label="Inquire on WhatsApp"
            >
                <MessageCircle className="h-5 w-5" />
            </Button>
        );
    }

    return (
        <Button
            variant={variant}
            size={size}
            className={`bg-green-600 hover:bg-green-700 text-white gap-2 ${className}`}
            onClick={handleWhatsAppClick}
        >
            <MessageCircle className="h-5 w-5" />
            {text}
        </Button>
    );
}
