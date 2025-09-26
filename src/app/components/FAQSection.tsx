'use client';

import { useState } from 'react';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    id: 1,
    question: "How does ScoutLeadz find relevant leads?",
    answer: "ScoutLeadz uses a AI matching algorithm to connect businesses based on their specific requirement and preferences."
  },
  {
    id: 2,
    question: "Can I control who I connect with?",
    answer: "Yes, you have full control over your connections. You can review recommendations and choose who to connect with based on your preferences and requirements."
  },
  {
    id: 3,
    question: "How do I get started with ScoutLeadz?",
    answer: "Getting started is simple: register your business, specify your requirements or offerings, and start receiving AI-matched recommendations. No technical setup needed."
  },
  {
    id: 4,
    question: "Can I update my requirements later?",
    answer: "Yes, you can update your requirements anytime. Our AI system will automatically adjust your matches based on your new preferences."
  },
  {
    id: 5,
    question: "Will my number be shared with others?",
    answer: "Your contact information is only shared with businesses you choose to connect with. We prioritize your privacy and data security."
  },
  {
    id: 6,
    question: "How safe is it to register on ScoutLeadz?",
    answer: "We implement industry-standard security measures to protect your data. All business information is encrypted and securely stored."
  },
  {
    id: 7,
    question: "Will I get all recommendations at a single time?",
    answer: "Recommendations are provided periodically to ensure quality matches. You'll receive notifications when new relevant matches are found."
  },
  {
    id: 8,
    question: "What if I want to stop my subscription?",
    answer: "You can cancel your subscription at any time. There are no long-term commitments, and you can continue using the free features."
  }
];

export default function FAQSection() {
  const [openItems, setOpenItems] = useState<number[]>([1]); // Start with first item open

  const toggleItem = (id: number) => {
    setOpenItems(current => 
      current.includes(id) 
        ? current.filter(itemId => itemId !== id)
        : [...current, id]
    );
  };

  return (
    <section id="faqs" className="bg-white py-20">
      <div className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* FAQs Badge and Heading */}
          <div className="text-center mb-12">
            <div className="inline-block bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-medium mb-4">
              FAQs
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold mb-8">
              <span className="text-[#1e293b]">We&apos;ve anticipated </span>
              <span className="text-blue-500">your questions</span>
            </h2>
          </div>

          {/* FAQ Items */}
          <div className="space-y-4">
            {faqData.map((faq) => {
              const isOpen = openItems.includes(faq.id);
              
              return (
                <div key={faq.id} className="border border-gray-200 rounded-lg overflow-hidden">
                  <div 
                    className={`flex justify-between items-center p-5 cursor-pointer transition-all duration-300 ease-in-out ${
                      isOpen ? 'bg-gray-50' : 'hover:bg-gray-50'
                    }`}
                    onClick={() => toggleItem(faq.id)}
                  >
                    <h3 className="text-lg font-medium text-gray-800">{faq.question}</h3>
                    <button 
                      className={`text-white bg-blue-500 rounded-full w-8 h-8 flex items-center justify-center transition-all duration-300 ease-in-out transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleItem(faq.id);
                      }}
                    >
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        className="h-5 w-5 transition-transform duration-300" 
                        viewBox="0 0 20 20" 
                        fill="currentColor"
                      >
                        <path 
                          fillRule="evenodd" 
                          d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" 
                          clipRule="evenodd" 
                        />
                      </svg>
                    </button>
                  </div>
                  <div 
                    className={`transition-all duration-300 ease-in-out transform origin-top ${
                      isOpen 
                        ? 'opacity-100 max-h-[500px]' 
                        : 'opacity-0 max-h-0'
                    }`}
                  >
                    <div className={`p-5 bg-blue-500 text-white transition-all duration-300 ease-in-out transform ${
                      isOpen ? 'translate-y-0' : '-translate-y-2'
                    }`}>
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
} 