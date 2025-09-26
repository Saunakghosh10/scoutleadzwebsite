import React from 'react';
import FooterSection from '../components/FooterSection';
import Link from 'next/link';
import Image from 'next/image';

export default function TermsPage() {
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
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Terms of Service</h1>
          
          <div className="prose max-w-none text-gray-700">
            <section className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Welcome to Scoutleadz</h2>
              <p className="mb-3">
                These Terms of Service outline the rules and regulations for the use of Scoutleadz's platform and services. 
                By accessing our platform and using our services, you agree to comply with and be bound by these terms. 
                If you do not agree to these terms, please do not use our website or services.
              </p>
              <p className="mb-3">
                Scoutleadz is an Indian company headquartered in Bengaluru, Karnataka.
              </p>
            </section>

            <section className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Use of Our Services</h2>
              <h3 className="text-lg font-medium text-gray-800 mb-2">Account Registration</h3>
              <p className="mb-3">
                To access features of our services, you may need to register for an account. You agree to provide accurate, 
                current, and complete information during the registration process and to update such information as necessary 
                to keep it accurate, current, and complete. You are responsible for maintaining the confidentiality of your 
                account login information and for all activities that occur under your account.
              </p>
            </section>

            <section className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Prohibited Activities</h2>
              <p className="mb-3">
                You agree not to engage in any of the following prohibited activities:
              </p>
              <ul className="list-disc pl-6 mb-3">
                <li>Using our services for any illegal purpose or in violation of any local, state, national, or international law.</li>
                <li>Interfering with or disrupting the security, integrity, or performance of our services.</li>
                <li>Attempting to gain unauthorized access to our systems or networks.</li>
                <li>Impersonating any person or entity or falsely stating or otherwise misrepresenting your affiliation with a person or entity.</li>
                <li>Using our services to transmit any viruses, worms, or other malicious software.</li>
              </ul>
            </section>

            <section className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Intellectual Property</h2>
              <p className="mb-3">
                All content and materials on our website, including but not limited to text, graphics, logos, and software, 
                are the property of Scoutleadz or its licensors and are protected by copyright, trademark, and other 
                intellectual property laws. You agree not to reproduce, distribute, or create derivative works based on 
                any content or materials from our website without our prior written consent.
              </p>
            </section>

            <section className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Termination</h2>
              <p className="mb-3">
                We reserve the right to suspend or terminate your access to our services at any time, without notice, 
                for conduct that we believe violates these Terms of Service or is otherwise harmful to other users 
                of our services, us, or third parties, or for any other reason in our sole discretion.
              </p>
            </section>

            <section className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Disclaimer of Warranties</h2>
              <p className="mb-3">
                Our services are provided "as is" and "as available" without any warranties of any kind, either express 
                or implied, including but not limited to implied warranties of merchantability, fitness for a particular 
                purpose, non-infringement, and title. We do not warrant that our services will be uninterrupted, error-free, or secure.
              </p>
            </section>

            <section className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Limitation of Liability</h2>
              <p className="mb-3">
                To the fullest extent permitted by law, Scoutleadz and its affiliates, officers, employees, agents, 
                and licensors shall not be liable for any indirect, incidental, special, consequential, or punitive damages, 
                or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, 
                goodwill, or other intangible losses, resulting from:
              </p>
              <ul className="list-disc pl-6 mb-3">
                <li>Your use of or inability to use our services.</li>
                <li>Any unauthorized access to or use of our servers and/or any personal information stored therein.</li>
                <li>Any interruption or cessation of transmission to or from our services.</li>
                <li>Any bugs, viruses, trojan horses, or the like that may be transmitted to or through our services by any third party.</li>
                <li>Any errors or omissions in any content or for any loss or damage incurred as a result of the use of any content posted, emailed, transmitted, or otherwise made available through our services.</li>
              </ul>
            </section>

            <section className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Indemnification</h2>
              <p className="mb-3">
                You agree to defend, indemnify, and hold harmless Scoutleadz and its affiliates, officers, employees, 
                agents, and licensors from and against any and all claims, damages, obligations, losses, liabilities, 
                costs, or debt, and expenses (including but not limited to attorney's fees) arising from:
              </p>
              <ul className="list-disc pl-6 mb-3">
                <li>Your use of and access to our services.</li>
                <li>Your violation of any term of these Terms of Service.</li>
                <li>Your violation of any third-party right, including without limitation any copyright, property, or privacy right.</li>
                <li>Any claim that your use of our services caused damage to a third party.</li>
              </ul>
            </section>

            <section className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Governing Law</h2>
              <p className="mb-3">
                These Terms of Service shall be governed and construed in accordance with the laws of India, without 
                regard to its conflict of law principles. Any disputes arising under or in connection with these Terms 
                of Service shall be subject to the exclusive jurisdiction of the courts located in Bengaluru, Karnataka.
              </p>
            </section>

            <section className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Changes to These Terms</h2>
              <p className="mb-3">
                We may modify these Terms of Service at any time. We will notify you of any changes by posting the new 
                Terms of Service on our website. You are advised to review these Terms of Service periodically for any changes. 
                Your continued use of our services after any modification to these Terms of Service constitutes your 
                acceptance of the new terms.
              </p>
            </section>

            <section className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Contact Us</h2>
              <p className="mb-3">
                If you have any questions about these Terms of Service, please contact us at:
              </p>
              <p className="mb-3">
                Scoutleadz<br />
                5th Floor, 91 Spring Board, Mahadevapura,<br />
                Bengaluru, Karnataka, India-560048
              </p>
              <p className="text-gray-500 mt-6 text-sm">
                This document was last updated on 20-06-2024.
              </p>
            </section>
          </div>
        </div>
      </main>

      <FooterSection />
    </div>
  );
} 