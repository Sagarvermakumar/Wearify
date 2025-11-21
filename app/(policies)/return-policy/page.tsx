import { siteConfig } from "@/lib/site-config";

export default function ReturnPolicyPage() {
    return (
        <div className="container mx-auto px-4 lg:px-8 py-12 max-w-3xl">
            <h1 className="text-3xl font-bold mb-8">Return & Exchange Policy</h1>
            <div className="prose prose-zinc dark:prose-invert">
                <p>
                    We want you to be completely happy with your purchase. If for any reason you are not satisfied, we accept returns and exchanges within 7 days of delivery.
                </p>
                <h2>Eligibility for Returns</h2>
                <ul>
                    <li>Your item must be unused and in the same condition that you received it.</li>
                    <li>It must be in the original packaging with all tags intact.</li>
                    <li>To complete your return, we require a receipt or proof of purchase.</li>
                </ul>
                <h2>Exchanges</h2>
                <p>
                    We only replace items if they are defective or damaged. If you need to exchange it for the same item, send us a message on WhatsApp at {siteConfig.whatsappNumber}.
                </p>
                <h2>Refunds</h2>
                <p>
                    Once your return is received and inspected, we will send you a notification. We will also notify you of the approval or rejection of your refund.
                    If you are approved, then your refund will be processed, and a credit will automatically be applied to your original method of payment, within a certain amount of days.
                </p>
            </div>
        </div>
    );
}
