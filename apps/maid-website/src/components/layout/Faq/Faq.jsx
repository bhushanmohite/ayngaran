import React, { useState } from 'react';
import iconPhone from '../../../assets/icons/icon-phone.svg';
import iconEmail from '../../../assets/icons/icon-email.svg';

const FAQComponent = () => {
  const [openFAQ, setOpenFAQ] = useState('arrival-time'); // First FAQ open by default

  const sidebarItems = [
    { id: 'procedures', title: 'Procedures & Regulations' },
    { id: 'situations', title: 'Situations' },
    { id: 'costings', title: 'Costings' },
    { id: 'others', title: 'Others' },
  ];

  const proceduresFAQs = [
    {
      id: 'arrival-time',
      question: 'How long does it take for my maid to arrive?',
      answer:
        'The arrival time for your maid largely depends on the processing time for her work permit and any additional document requirements. The arrival time also depends on the availability of the Entry Approval date from MOM.\n\nIf additional processing is necessary, it can take longer for the maid to arrive. Nonetheless, we will follow up closely with the authorities and keep you updated.',
    },
    {
      id: 'bliss-helper',
      question: 'Why engage Bliss Helper?',
    },
    {
      id: 'security-bond',
      question: 'What is the security bond ($5,000)?',
    },
    {
      id: 'bond-alternatives',
      question: 'Are there alternatives to the security bond?',
    },
    {
      id: 'maid-insurance',
      question: '6 Important Questions about Maid Insurance',
    },
    {
      id: 'medical-checks',
      question: 'What are the medical checks my maid must go through?',
    },
    {
      id: 'employer-responsibilities',
      question: 'What are my responsibilities as a maid employer?',
    },
    {
      id: 'rest-days',
      question: 'Do I need to provide rest days for my maid?',
    },
    {
      id: 'sip-program',
      question: 'What is the SIP program about?',
    },
  ];

  const situationsFAQs = [
    {
      id: 'send-money-home',
      question: 'How can my maid send money home?',
    },
    {
      id: 'maid-runs-away',
      question: 'What to do if your maid runs away?',
    },
    {
      id: 'maid-pregnant',
      question: 'What to do if your maid gets pregnant?',
    },
    {
      id: 'problems-with-maid',
      question: "What if you're experiencing problems with your maid?",
    },
  ];

  const contactDetails = [
    {
      icon: iconPhone,
      title: 'Phone',
      value: '+65 9755 2355',
      href: 'tel:+6597552355',
    },
    {
      icon: iconEmail,
      title: 'Email',
      value: 'ayngaran.ea@gmail.com',
      href: 'mailto:ayngaran.ea@gmail.com',
    },
  ];

  const toggleFAQ = (faqId) => {
    setOpenFAQ(openFAQ === faqId ? null : faqId);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 100; // height of fixed header
      const extraOffset = 70; // additional offset as you requested
      const totalOffset = headerOffset + extraOffset;

      const elementPosition = element.offsetTop;
      const offsetPosition = elementPosition - totalOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="py-12">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Sidebar */}
          <div className="lg:col-span-4">
            <div className="sticky top-[100px] space-y-6">
              {/* Navigation Menu */}
              <div className="bg-white border border-gray-200">
                <nav className="p-4">
                  {sidebarItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className="w-full flex items-center font-medium justify-between p-3 text-left text-brand-blue hover:text-brand-red border-b border-gray-200 last:border-b-0"
                    >
                      <span>{item.title}</span>
                      <span className="text-brand-blue">→</span>
                    </button>
                  ))}
                </nav>
              </div>

              {/* Contact Help Box */}
              <div className="bg-brand-red text-white p-6">
                <h3 className="text-xl font-bold mb-3">How Can We Help?</h3>
                <p className="text-red-100 mb-6">
                  If You need any helps, Please feel free to Contact Us
                </p>

                <div className="space-y-5">
                  {contactDetails.map((contact, index) => (
                    <a
                      key={index}
                      href={contact.href}
                      className="group flex items-center text-white"
                    >
                      {/* Icon Circle */}
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center relative overflow-hidden mr-4 transition-colors duration-300">
                        {/* Hover overlay: bg-brand-blue */}
                        <div className="absolute inset-0 bg-brand-blue rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-300 ease-out origin-center"></div>

                        {/* Icon inside */}
                        <span className="m-auto relative z-10">
                          <img
                            src={contact.icon}
                            alt={contact.title}
                            className="w-6 h-6 transition-all duration-300 group-hover:brightness-0 group-hover:invert"
                          />
                        </span>
                      </div>

                      {/* Contact Text */}
                      <span className="font-medium relative z-10 group-hover:text-white transition-colors duration-300">
                        {contact.value}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-8">
            {/* Procedures & Regulations Section */}
            <div id="procedures" className="mb-12 scroll-mt-24">
              <h2 className="text-3xl font-bold text-brand-red mb-8">
                Procedures & Regulations
              </h2>

              <div className="space-y-3">
                {proceduresFAQs.map((faq, index) => (
                  <div
                    key={faq.id}
                    id={faq.id}
                    className="bg-white border border-gray-200 scroll-mt-24"
                  >
                    <button
                      onClick={() => toggleFAQ(faq.id)}
                      className="w-full p-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                    >
                      <h3 className="text-lg font-semibold text-brand-blue pr-4">
                        {faq.question}
                      </h3>
                      <div className="flex-shrink-0">
                        {openFAQ === faq.id ? (
                          <div className="w-8 h-8 flex items-center justify-center">
                            <span className="text-brand-blue text-2xl leading-none">
                              −
                            </span>
                          </div>
                        ) : (
                          <div className="w-8 h-8 flex items-center justify-center">
                            <span className="text-brand-blue  text-2xl leading-none">
                              +
                            </span>
                          </div>
                        )}
                      </div>
                    </button>

                    {openFAQ === faq.id && faq.answer && (
                      <div className="px-4 pb-4">
                        <div className="pt-3">
                          {faq.answer.split('\n\n').map((paragraph, pIndex) => (
                            <p
                              key={pIndex}
                              className="text-gray-700 leading-relaxed mb-3 last:mb-0"
                            >
                              {paragraph}
                            </p>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Situations Section */}
            <div id="situations" className="mb-12 scroll-mt-24">
              <h2 className="text-3xl font-bold text-brand-red mb-8">
                Situations
              </h2>

              <div className="space-y-3">
                {situationsFAQs.map((faq) => (
                  <div
                    key={faq.id}
                    id={faq.id}
                    className="bg-white border border-gray-200 scroll-mt-24"
                  >
                    <button
                      onClick={() => toggleFAQ(faq.id)}
                      className="w-full p-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                    >
                      <h3 className="text-lg font-semibold text-brand-blue pr-4">
                        {faq.question}
                      </h3>
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 flex items-center justify-center">
                          <span className="text-brand-blue text-2xl leading-none">
                            +
                          </span>
                        </div>
                      </div>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQComponent;
