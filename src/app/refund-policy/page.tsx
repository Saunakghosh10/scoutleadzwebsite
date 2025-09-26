import FooterSection from "../components/FooterSection";
import Link from "next/link";
import Image from "next/image";

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header/Nav */}
      <header className="bg-white py-4 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <Link href="/" className="flex items-center">
              <Image 
                src="/assets/scoutleadz.png" 
                alt="Scoutleadz Logo" 
                width={40} 
                height={40} 
                className="mr-2"
              />
              <span className="text-xl font-bold text-gray-900">Scoutleadz</span>
            </Link>
            <Link href="/" className="text-blue-600 hover:text-blue-800">
              Back to Home
            </Link>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-grow bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-white rounded-lg shadow-sm p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Refund Policy</h1>
            
            <section className="mb-6">
              <h2 className="text-xl font-semibold mb-3 text-gray-800">Introduction</h2>
              <p className="text-gray-600 mb-4">
                Thank you for choosing Scoutleadz. We value your satisfaction and aim to provide the best possible service. 
                This Refund Policy outlines the terms and conditions for refunds on our services.
              </p>
            </section>

            <section className="mb-6">
              <h2 className="text-xl font-semibold mb-3 text-gray-800">Eligibility for Refunds</h2>
              <p className="text-gray-600 mb-2">
                Refunds may be considered under the following circumstances:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li><strong>Within 30 Days:</strong> Requests made within 30 days of purchase.</li>
                <li><strong>Service Not Delivered:</strong> If the service promised was not delivered as described.</li>
                <li><strong>Defective Service:</strong> If the service provided is defective or not as per the agreed terms.</li>
              </ul>
            </section>

            <section className="mb-6">
              <h2 className="text-xl font-semibold mb-3 text-gray-800">Non-Refundable Items</h2>
              <p className="text-gray-600 mb-2">
                The following are generally non-refundable:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Customized services specifically tailored to your needs.</li>
                <li>Services that have already been fully or partially executed.</li>
                <li>Subscription fees for ongoing services beyond the initial purchase period.</li>
              </ul>
            </section>

            <section className="mb-6">
              <h2 className="text-xl font-semibold mb-3 text-gray-800">Refund Process</h2>
              <ol className="list-decimal pl-6 text-gray-600 space-y-2">
                <li>Contact our support team at <a href="mailto:help@Scoutleadz.com" className="text-blue-600 hover:underline">help@Scoutleadz.com</a>.</li>
                <li>Provide your order details and reason for the refund request.</li>
                <li>Our team will review your request and respond within 5 business days.</li>
                <li>If approved, refunds will be processed within 14 business days.</li>
              </ol>
            </section>

            <section className="mb-6">
              <h2 className="text-xl font-semibold mb-3 text-gray-800">Refund Method</h2>
              <p className="text-gray-600">
                Refunds will be credited to the original method of payment used for the purchase.
              </p>
            </section>

            <section className="mb-6">
              <h2 className="text-xl font-semibold mb-3 text-gray-800">Cancellation of Services</h2>
              <p className="text-gray-600">
                For ongoing services, cancellation requests should be submitted at least 7 days before the next billing
                cycle to avoid charges for the upcoming period.
              </p>
            </section>

            <section className="mb-6">
              <h2 className="text-xl font-semibold mb-3 text-gray-800">Exceptions</h2>
              <p className="text-gray-600">
                Scoutleadz reserves the right to handle refund requests on a case-by-case basis. We may offer alternatives
                such as service credits or extended service periods in lieu of monetary refunds.
              </p>
            </section>

            <section className="mb-6">
              <h2 className="text-xl font-semibold mb-3 text-gray-800">Changes to This Policy</h2>
              <p className="text-gray-600">
                We reserve the right to modify this Refund Policy at any time. Changes will be effective immediately
                upon posting on our website.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3 text-gray-800">Contact Us</h2>
              <p className="text-gray-600">
                If you have any questions about our Refund Policy, please contact us at{" "}
                <a href="mailto:help@Scoutleadz.com" className="text-blue-600 hover:underline">help@Scoutleadz.com</a>.
              </p>
              <p className="text-gray-500 mt-4 text-sm">
                This document was last updated on May 11, 2024.
              </p>
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <FooterSection />
    </div>
  );
} 