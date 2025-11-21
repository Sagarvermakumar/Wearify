import { siteConfig } from "@/lib/site-config";

export default function PrivacyPolicyPage() {
    return (
        <div className="container mx-auto px-4 lg:px-8 py-12 max-w-3xl">
            <h1 className="text-3xl font-bold mb-8">Privacy Policy</h1>
            <div className="prose prose-zinc dark:prose-invert">
                <p>Last updated: {new Date().toLocaleDateString()}</p>
                <p>
                    At {siteConfig.name}, accessible from {siteConfig.links.instagram}, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by {siteConfig.name} and how we use it.
                </p>
                <h2>Information We Collect</h2>
                <p>
                    The personal information that you are asked to provide, and the reasons why you are asked to provide it, will be made clear to you at the point we ask you to provide your personal information.
                </p>
                <p>
                    If you contact us directly via WhatsApp, we may receive additional information about you such as your name, phone number, the contents of the message and/or attachments you may send us, and any other information you may choose to provide.
                </p>
                <h2>How We Use Your Information</h2>
                <p>We use the information we collect in various ways, including to:</p>
                <ul>
                    <li>Provide, operate, and maintain our website</li>
                    <li>Improve, personalize, and expand our website</li>
                    <li>Understand and analyze how you use our website</li>
                    <li>Communicate with you, either directly or through one of our partners, including for customer service, to provide you with updates and other information relating to the website, and for marketing and promotional purposes</li>
                </ul>
            </div>
        </div>
    );
}
