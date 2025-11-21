import { siteConfig } from "@/lib/site-config";

export default function AboutPage() {
    return (
        <div className="container mx-auto px-4 lg:px-8 py-12 max-w-3xl">
            <h1 className="text-4xl font-bold mb-8 text-center">About Us</h1>
            <div className="prose prose-zinc dark:prose-invert mx-auto">
                <p className="text-lg text-muted-foreground mb-6">
                    Welcome to {siteConfig.name}, your number one source for all things fashion. We&apos;re dedicated to providing you the very best of clothing, with an emphasis on quality, style, and customer service.
                </p>
                <p className="mb-4">
                    Founded in 2024, {siteConfig.name} has come a long way from its beginnings. When we first started out, our passion for &quot;eco-friendly and stylish clothing&quot; drove us to start our own business.
                </p>
                <p className="mb-4">
                    We hope you enjoy our products as much as we enjoy offering them to you. If you have any questions or comments, please don&apos;t hesitate to contact us.
                </p>
                <p className="font-semibold mt-8">
                    Sincerely,<br />
                    The {siteConfig.name} Team
                </p>
            </div>
        </div>
    );
}
