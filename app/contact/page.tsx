import { siteConfig } from "@/lib/site-config";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="container mx-auto px-4 lg:px-8 py-12 max-w-4xl">
            <h1 className="text-4xl font-bold mb-12 text-center">Contact Us</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-8">
                    <div>
                        <h2 className="text-2xl font-semibold mb-4">Get in Touch</h2>
                        <p className="text-muted-foreground mb-6">
                            We&apos;d love to hear from you. Whether you have a question about our products, pricing, or anything else, our team is ready to answer all your questions.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-start gap-4">
                            <div className="bg-zinc-100 dark:bg-zinc-800 p-3 rounded-full">
                                <MapPin className="h-6 w-6" />
                            </div>
                            <div>
                                <h3 className="font-medium">Visit Us</h3>
                                <p className="text-muted-foreground">{siteConfig.address}</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="bg-zinc-100 dark:bg-zinc-800 p-3 rounded-full">
                                <Mail className="h-6 w-6" />
                            </div>
                            <div>
                                <h3 className="font-medium">Email Us</h3>
                                <p className="text-muted-foreground">{siteConfig.email}</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="bg-zinc-100 dark:bg-zinc-800 p-3 rounded-full">
                                <Phone className="h-6 w-6" />
                            </div>
                            <div>
                                <h3 className="font-medium">Call Us</h3>
                                <p className="text-muted-foreground">{siteConfig.whatsappNumber}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-zinc-50 dark:bg-zinc-900 p-8 rounded-2xl border dark:border-zinc-800 flex flex-col items-center justify-center text-center">
                    <h2 className="text-2xl font-semibold mb-4">Quick Chat</h2>
                    <p className="text-muted-foreground mb-8">
                        The fastest way to reach us is via WhatsApp. Click the button below to start a chat.
                    </p>
                    <WhatsAppButton size="lg" className="w-full sm:w-auto" text="Chat on WhatsApp" />
                </div>
            </div>
        </div>
    );
}
