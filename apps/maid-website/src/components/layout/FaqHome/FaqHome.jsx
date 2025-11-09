import React, { useState } from 'react';
import homeFaq from '../../../assets/images/faq-home.jpg';
import homeFaqAvif from '../../../assets/images/faq-home.avif';
import homeFaqWebp from '../../../assets/images/faq-home.webp';
import Subtitle from '../../ui/Subtitle/Subtitle';
import Title from '../../ui/Title/Title';
import OptimizedImage from '../../common/OptimizedImage/OptimizedImage';

function FaqHome() {
  const [openItem, setOpenItem] = useState(0); // First item open by default

  const faqData = [
    {
      question: "What if I'm matched with a helper that I don't like?",
      answer:
        'If within 6 months, you realise that the helper is not a good fit with your family, simply contact us and we will assist you with finding a replacement helper, without any replacement fees. Do note that third party costs still apply.',
    },
    {
      question: 'Can I transfer my maid to your agency?',
      answer:
        'Yes, we can help facilitate the transfer of your existing maid to our agency. There are certain procedures and documentation requirements that need to be completed. Please contact us for more details about the transfer process.',
    },
    {
      question: 'What is the insurance payment process?',
      answer:
        'We handle all insurance-related payments and procedures on your behalf. This includes medical insurance, personal accident insurance, and security bond. All payments are processed transparently with detailed documentation provided to you.',
    },
    {
      question: 'Are there any Maid Levy Concessions?',
      answer:
        'Yes, there are various maid levy concessions available depending on your household composition. Concessions are available for households with elderly, children, or persons with disabilities. We will help you apply for applicable concessions during the hiring process.',
    },
    {
      question: 'How Can My Maid Send Money Home?',
      answer:
        'There are several secure and convenient ways for domestic helpers to send money home, including bank transfers, remittance services, and online money transfer platforms. We can provide guidance on the most cost-effective and reliable options available.',
    },
  ];

  const toggleItem = (index) => {
    setOpenItem(openItem === index ? -1 : index);
  };

  return (
    <section className="py-12 lg:py-18 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Left side - Image */}
          <div className="relative">
            <div>
              <OptimizedImage
                src={homeFaq}
                webpSrc={homeFaqWebp}
                avifSrc={homeFaqAvif}
                alt="Happy woman with cleaning supplies"
                loading="lazy"
                className="w-[95%] h-auto object-cover"
              />
            </div>
          </div>

          {/* Right side - FAQ Content */}
          <div className="space-y-6">
            {/* Header */}
            <div className="space-y-3">
              <Subtitle>OUR FAQS</Subtitle>
              <Title>
                Popular Questions <br />
                From Our Client
              </Title>
            </div>

            {/* FAQ Items */}
            <div className="space-y-4 mt-8">
              {faqData.map((item, index) => (
                <div
                  key={index}
                  className="border border-gray-200 overflow-hidden bg-white"
                >
                  <button
                    onClick={() => toggleItem(index)}
                    className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-gray-50 transition-colors duration-200"
                  >
                    <span className="text-lg font-medium text-brand-blue pr-4">
                      {item.question}
                    </span>
                    <div className="flex-shrink-0 text-2xl text-brand-blue transition-transform duration-300">
                      {openItem === index ? '−' : '+'}
                    </div>
                  </button>

                  <div
                    className={`transition-all duration-300 ease-out overflow-hidden ${
                      openItem === index ? 'max-h-96' : 'max-h-0'
                    }`}
                  >
                    <div className="px-6 pb-4">
                      <p className="text-gray-600 leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FaqHome;
