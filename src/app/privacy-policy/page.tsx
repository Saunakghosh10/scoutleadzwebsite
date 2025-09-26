import React from 'react';
import FooterSection from '../components/FooterSection';
import Link from 'next/link';
import Image from 'next/image';

export default function PrivacyPolicyPage() {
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
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Privacy Policy</h1>
          
          <div className="prose max-w-none text-gray-700">
            <section className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Welcome to Scoutleadz!</h2>
              <p className="mb-3">
                We prioritize the privacy of our visitors and users. This Privacy Policy outlines the types of information 
                we gather and how we utilize it. For any questions or further details about our Privacy Policy, please feel 
                free to get in touch with us. This Privacy Policy is relevant to information collected through our online 
                services and software. It does not cover data gathered through other methods or channels.
              </p>
            </section>

            <section className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Consent</h2>
              <p className="mb-3">
                By using our website and applications, you agree to this Privacy Policy.
              </p>
            </section>

            <section className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Information We Gather</h2>
              <p className="mb-3">
                When you engage with our website and software, we may request certain personal details. 
                The types of information we collect include:
              </p>
              <ul className="list-disc pl-6 mb-3">
                <li>
                  <strong>Personal Information:</strong> Information you provide directly to us, such as your name, 
                  email address, phone number, and other details shared when you contact us or register for our services.
                </li>
                <li>
                  <strong>Usage Data:</strong> Information automatically gathered as you use our website and applications. 
                  This can include your IP address, browser type, device details, pages visited, and actions taken on our site.
                </li>
                <li>
                  <strong>Social Media Profiles:</strong> Information from your social media profiles if you choose to 
                  connect them with our services.
                </li>
              </ul>
            </section>

            <section className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">How We Use Your Information</h2>
              <p className="mb-3">
                The information we collect is used for various purposes, such as:
              </p>
              <ul className="list-disc pl-6 mb-3">
                <li>Operating and maintaining our website and applications.</li>
                <li>Enhancing and personalizing your experience with our services.</li>
                <li>Understanding how users interact with our website and software.</li>
                <li>Developing new features and improving existing services.</li>
                <li>Communicating with you, providing customer support, and sending updates about our services.</li>
                <li>Sending promotional materials and marketing communications.</li>
                <li>Detecting and preventing fraudulent activities.</li>
              </ul>
            </section>

            <section className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Log Files</h2>
              <p className="mb-3">
                Scoutleadz utilizes log files to track user activity on our website. This is a standard practice among 
                web hosting companies. The data collected in log files includes IP addresses, browser types, ISPs, date 
                and time stamps, referring/exit pages, and click counts. This information helps us analyze trends, manage 
                the site, track users&apos; movements, and gather demographic data.
              </p>
            </section>

            <section className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Cookies and Tracking Technologies</h2>
              <p className="mb-3">
                Our website uses cookies and similar tracking technologies to improve your browsing experience. 
                Cookies store information about your preferences and the pages you visit, which helps us tailor our 
                content based on your browser type and other data. For more information about cookies, please refer 
                to the &quot;What Are Cookies&quot; section.
              </p>
            </section>

            <section className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Advertising and Third-Party Privacy Policies</h2>
              <p className="mb-3">
                Scoutleadz collaborates with third-party ad networks that may use cookies, JavaScript, or web beacons 
                to display advertisements and monitor their effectiveness. These third parties automatically receive your 
                IP address when this occurs. We do not have access to or control over these cookies used by third-party 
                advertisers. We recommend reviewing the privacy policies of these third-party ad networks for more detailed 
                information about their practices and how to opt-out of certain options.
              </p>
            </section>

            <section className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Third-Party Links</h2>
              <p className="mb-3">
                Our website may contain links to third-party sites. The privacy policy of Scoutleadz does not apply to these 
                external sites. We advise you to review the privacy policies of any third-party websites you visit.
              </p>
            </section>

            <section className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Data Sharing and Disclosure</h2>
              <p className="mb-3">
                Scoutleadz may share your information with third-party service providers and partners who assist us in 
                operating our website, conducting business, or providing services to you. These parties are obligated to 
                keep your information confidential and use it only for the purposes specified by us.
              </p>
            </section>

            <section className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Your Data Protection Rights</h2>
              <p className="mb-3">
                We want to ensure you are fully aware of your data protection rights. Depending on your location, 
                you may have the following rights:
              </p>
              <ul className="list-disc pl-6 mb-3">
                <li><strong>Right to Access:</strong> You can request copies of your personal data.</li>
                <li><strong>Right to Rectification:</strong> You can request corrections to any inaccurate or incomplete information we have about you.</li>
                <li><strong>Right to Erasure:</strong> You can request the deletion of your personal data under certain conditions.</li>
                <li><strong>Right to Restrict Processing:</strong> You can request that we limit the processing of your personal data under certain conditions.</li>
                <li><strong>Right to Object to Processing:</strong> You can object to our processing of your personal data under certain conditions.</li>
                <li><strong>Right to Data Portability:</strong> You can request that we transfer your data to another organization, or directly to you, under certain conditions.</li>
              </ul>
              <p className="mb-3">
                If you wish to exercise any of these rights, please contact us. We have one month to respond to your request.
              </p>
            </section>

            <section className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Children&apos;s Privacy</h2>
              <p className="mb-3">
                Scoutleadz does not knowingly collect personal information from children under the age of 13. 
                If you believe your child has provided us with such information, please contact us immediately, 
                and we will take steps to remove that information from our records.
              </p>
            </section>

            <section className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Grievance Officer</h2>
              <p className="mb-3">
                If you have any concerns or questions about our Privacy Policy or data privacy practices, 
                please contact us at info@Scoutleadz.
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