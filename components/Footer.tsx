import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { Facebook, Instagram, Twitter, MapPin, Mail, Phone } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-zinc-950 text-zinc-200 dark:bg-zinc-950 dark:text-zinc-400">
            <div className="container mx-auto px-4 lg:px-8 py-12 md:py-16">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
                    <div className="space-y-4">
                        <h3 className="text-xl font-bold text-white">{siteConfig.name}</h3>
                        <p className="text-sm text-zinc-400 max-w-xs">
                            {siteConfig.description}. Quality fashion for everyone.
                        </p>
                        <div className="flex gap-4">
                            <Link href={siteConfig.links.instagram} className="hover:text-white transition-colors">
                                <Instagram className="h-5 w-5" />
                                <span className="sr-only">Instagram</span>
                            </Link>
                            <Link href={siteConfig.links.facebook} className="hover:text-white transition-colors">
                                <Facebook className="h-5 w-5" />
                                <span className="sr-only">Facebook</span>
                            </Link>
                            <Link href={siteConfig.links.twitter} className="hover:text-white transition-colors">
                                <Twitter className="h-5 w-5" />
                                <span className="sr-only">Twitter</span>
                            </Link>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                            Shop
                        </h4>
                        <ul className="space-y-2 text-sm text-zinc-400">
                            {siteConfig.navItems.map((item) => (
                                <li key={item.href}>
                                    <Link href={item.href} className="hover:text-white transition-colors">
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                            Support
                        </h4>
                        <ul className="space-y-2 text-sm text-zinc-400">
                            <li>
                                <Link href="/contact" className="hover:text-white transition-colors">
                                    Contact Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/about" className="hover:text-white transition-colors">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/privacy-policy" className="hover:text-white transition-colors">
                                    Privacy Policy
                                </Link>
                            </li>
                            <li>
                                <Link href="/return-policy" className="hover:text-white transition-colors">
                                    Return Policy
                                </Link>
                            </li>
                            <li>
                                <Link href="/shipping-policy" className="hover:text-white transition-colors">
                                    Shipping Policy
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                            Contact
                        </h4>
                        <ul className="space-y-3 text-sm text-zinc-400">
                            <li className="flex items-start gap-3">
                                <MapPin className="h-5 w-5 shrink-0" />
                                <span>{siteConfig.address}</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="h-5 w-5 shrink-0" />
                                <span>{siteConfig.whatsappNumber}</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="h-5 w-5 shrink-0" />
                                <span>{siteConfig.email}</span>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 border-t border-zinc-800 pt-8 text-center text-sm text-zinc-500">
                    <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
