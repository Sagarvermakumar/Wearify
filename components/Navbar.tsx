"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetHeader } from "@/components/ui/sheet";
import { ModeToggle } from "@/components/mode-toggle";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import {
    Menu,
    Search,
    ShoppingBag,
    Home,
    Shirt,
    User,
    Smile,
    Sparkles,
    Snowflake,
    X,
} from "lucide-react";

// Map icons to nav items
const navIcons: Record<string, React.ElementType> = {
    Home: Home,
    Men: User,
    Women: ShoppingBag,
    Kids: Smile,
    Ethnic: Sparkles,
    Winter: Snowflake,
};

export function Navbar() {
    const pathname = usePathname();
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const isActive = (href: string) => pathname === href;

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between">
                {/* Left: Logo */}
                <Link href="/" className="flex items-center gap-2 font-bold text-xl md:text-2xl">
                    <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
                        <ShoppingBag className="h-5 w-5" />
                    </div>
                    <span className="hidden sm:inline-block">{siteConfig.name}</span>
                    <span className="sm:hidden">ClothStore</span>
                </Link>

                {/* Center: Desktop Navigation */}
                <nav className="hidden lg:flex items-center gap-1">
                    {siteConfig.navItems.map((item) => {
                        const Icon = navIcons[item.label] || Home;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                                    isActive(item.href)
                                        ? "bg-primary/10 text-primary"
                                        : "text-muted-foreground"
                                )}
                            >
                                <Icon className="h-4 w-4" />
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                {/* Right: Actions */}
                <div className="flex items-center gap-2 md:gap-4">
                    {/* Desktop Search */}
                    <div className="hidden md:flex items-center relative">
                        <div
                            className={cn(
                                "transition-all duration-300 overflow-hidden",
                                isSearchOpen ? "w-64 opacity-100" : "w-0 opacity-0"
                            )}
                        >
                            <Input
                                type="search"
                                placeholder="Search products..."
                                className="h-9 pr-8"
                                autoFocus={isSearchOpen}
                                onBlur={() => !isSearchOpen && setIsSearchOpen(false)}
                            />
                        </div>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setIsSearchOpen(!isSearchOpen)}
                            className={cn(isSearchOpen && "absolute right-0")}
                        >
                            {isSearchOpen ? (
                                <X className="h-5 w-5" onClick={() => setIsSearchOpen(false)} />
                            ) : (
                                <Search className="h-5 w-5" />
                            )}
                            <span className="sr-only">Search</span>
                        </Button>
                    </div>

                    {/* WhatsApp Button (Desktop) */}
                    <div className="hidden md:block">
                        <WhatsAppButton size="sm" text="Inquire" />
                    </div>

                    {/* Theme Toggle (Desktop) */}
                    <div className="hidden md:block">
                        <ModeToggle />
                    </div>

                    {/* Mobile Menu Trigger */}
                    <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                        <SheetTrigger asChild>
                            <Button variant="outline" size="icon" className="lg:hidden">
                                <Menu className="h-6 w-6" />
                                <span className="sr-only">Toggle menu</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left" className="flex flex-col p-0 w-[300px]">
                            <SheetHeader className="p-6 border-b text-left">
                                <SheetTitle className="flex items-center gap-2 font-bold text-xl">
                                    <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
                                        <ShoppingBag className="h-5 w-5" />
                                    </div>
                                    {siteConfig.name}
                                </SheetTitle>
                            </SheetHeader>

                            <div className="flex-1 overflow-y-auto py-6 px-4">
                                {/* Mobile Search */}
                                <div className="mb-6">
                                    <div className="relative">
                                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            type="search"
                                            placeholder="Search products..."
                                            className="pl-9"
                                        />
                                    </div>
                                </div>

                                {/* Mobile Nav Links */}
                                <nav className="flex flex-col gap-2">
                                    {siteConfig.navItems.map((item) => {
                                        const Icon = navIcons[item.label] || Home;
                                        return (
                                            <Link
                                                key={item.href}
                                                href={item.href}
                                                onClick={() => setIsMobileMenuOpen(false)}
                                                className={cn(
                                                    "flex items-center gap-3 px-4 py-3 rounded-lg text-base font-medium transition-colors hover:bg-accent",
                                                    isActive(item.href)
                                                        ? "bg-primary/10 text-primary"
                                                        : "text-muted-foreground"
                                                )}
                                            >
                                                <Icon className="h-5 w-5" />
                                                {item.label}
                                            </Link>
                                        );
                                    })}
                                </nav>
                            </div>

                            {/* Mobile Footer Actions */}
                            <div className="p-6 border-t bg-muted/20 space-y-4">
                                <WhatsAppButton className="w-full justify-center" text="Chat on WhatsApp" />
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium text-muted-foreground">Theme</span>
                                    <ModeToggle />
                                </div>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
}
