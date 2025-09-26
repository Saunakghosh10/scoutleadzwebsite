import React from 'react';
import FooterSection from '../components/FooterSection';
import Link from 'next/link';
import Image from 'next/image';

export default function CancellationPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white shadow-sm py-4">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <Link href="/">
            <div className="flex items-center cursor-pointer">
              <Image src="/assets/scoutleadz.png" alt="Scoutleadz Logo" width={40} height={40} className="mr-2" />
              <span className="text-xl font-bold text-gray-900">Scoutleadz</span>
            </div>
          </Link>
          <Link href="/" className="text-blue-600 hover:text-blue-800">
            Back to Home
          </Link>
        </div>
      </header>

      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6 mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Cancellation Policy</h1>
          
          <div className="prose max-w-none text-gray-700">
            <section className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Welcome to Scoutleadz</h2>
              <p className="mb-3">
                At Scoutleadz, we value our customer relationships and understand that circumstances may require you 
                to cancel our services. This policy outlines our cancellation procedures and terms.
              </p>
            </section>

            <section className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Subscription Cancellation</h2>
              <p className="mb-3">
                You can cancel your subscription with Scoutleadz at any time by following these steps:
              </p>
              <ol className="list-decimal pl-6 mb-3">
                <li>Log into your Scoutleadz account</li>
                <li>Navigate to Account Settings</li>
                <li>Select &quot;Subscription Management&quot;</li>
                <li>Click on &quot;Cancel Subscription&quot;</li>
                <li>Alternatively, contact our support team for assistance</li>
              </ol>
            </section>

            <section className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Cancellation Terms</h2>
              <ul className="list-disc pl-6 mb-3">
                <li><strong>Notice Period:</strong> A 7-day notice is required for all cancellations.</li>
                <li><strong>Service Access:</strong> Your access will continue until the end of your current billing period.</li>
                <li><strong>Data Retention:</strong> Your data will be retained for 30 days after cancellation.</li>
                <li><strong>Refunds:</strong> Please refer to our <Link href="/refund-policy" className="text-blue-600 hover:text-blue-800">refund policy</Link> for details about refund eligibility.</li>
              </ul>
            </section>

            <section className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Account Termination</h2>
              <p className="mb-3">
                Scoutleadz reserves the right to terminate accounts in cases of:
              </p>
              <ul className="list-disc pl-6 mb-3">
                <li>Violation of our terms of service</li>
                <li>Non-payment of fees</li>
                <li>Fraudulent activities</li>
                <li>Misuse of our platform</li>
              </ul>
            </section>

            <section className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Data Export</h2>
              <p className="mb-3">
                Before cancellation, we recommend exporting any important data from your account. Contact our 
                support team if you need assistance with data export.
              </p>
            </section>

            <section className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Contact Us</h2>
              <p className="mb-3">
                For any questions about cancellation or assistance, please contact us at:
              </p>
              <p className="mb-3">
                Scoutleadz<br />
                5th Floor, 91 Spring Board, Mahadevapura,<br />
                Bengaluru, Karnataka, India-560048
              </p>
              <p className="text-gray-500 mt-6 text-sm">
                This document was last updated on 05-11-2024.
              </p>
            </section>
          </div>
        </div>
      </main>

      <FooterSection />
    </div>
  );
} 