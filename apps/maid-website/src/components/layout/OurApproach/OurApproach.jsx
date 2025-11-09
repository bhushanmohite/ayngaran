import React, { useState } from 'react';

// Placeholder imports - replace with your actual image imports
import approachImage1 from '../../../assets/images/our-approach-1.jpg';
import approachImage2 from '../../../assets/images/our-approach-2.jpg';
import applyNow from '../../../assets/images/apply-now.jpg';
import Subtitle from '../../ui/Subtitle/Subtitle';
import Title from '../../ui/Title/Title';

function OurApproach() {
  const [activeTab, setActiveTab] = useState('vision');

  const checkFeatures = [
    {
      title: 'Personalized Support, Every Step of the Way',
      description: 'Dedicated guidance tailored to your specific needs',
    },
    {
      title: 'Tailored Matches for Your Household Needs',
      description: 'Custom matching based on your family requirements',
    },
    {
      title: 'Trusted Expertise in Domestic Staffing',
      description: 'Years of experience in helper placement services',
    },
    {
      title: 'Excellence in Helper Recruitment Services',
      description: 'Comprehensive screening and preparation process',
    },
    {
      title: 'Committed to Quality and Reliability',
      description: 'Consistent service standards you can depend on',
    },
    {
      title: 'Your Peace of Mind, Our Priority',
      description: 'Complete support throughout the entire process',
    },
  ];

  const tabContent = {
    vision:
      'To simplify the domestic helper hiring process through expert guidance—ensuring every family finds the right support with ease, trust, and care.',
    mission:
      'Our dedicated team works closely with you to understand your household needs. With experienced consultants and a careful matching process, we ensure that every helper is well-prepared and well-suited—giving your family the reliable support it deserves.',
    values:
      'We believe in building meaningful connections between families and domestic helpers through transparency, professionalism, and genuine care for both parties.',
  };

  return (
    <section className="py-16 lg:py-18">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content Section */}
          <div className="space-y-8">
            {/* Section Header */}
            <div className="space-y-3">
              <Subtitle>OUR APPROACH</Subtitle>
              <Title>
                Connecting Families With <br className="hidden lg:inline" />
                Care They Can Trust
              </Title>

              <p className="leading-relaxed">
                Our dedicated team works closely with you to understand your
                household needs. With experienced consultants and a careful
                matching process, we ensure that every helper is well-prepared
                and well-suited—giving your family the reliable support it
                deserves.
              </p>
            </div>

            {/* Tab Navigation */}
            <div className="flex lg:space-x-10 border-b border-gray-200">
              <button
                onClick={() => setActiveTab('vision')}
                className={`pb-3 text-lg font-medium px-8 cursor-pointer transition-colors relative ${
                  activeTab === 'vision'
                    ? 'text-brand-red border-b-2 border-brand-red'
                    : 'text-gray-600 hover:text-brand-red'
                }`}
              >
                Our Vision
              </button>
              <button
                onClick={() => setActiveTab('mission')}
                className={`pb-3 text-lg font-medium px-8 cursor-pointer transition-colors relative ${
                  activeTab === 'mission'
                    ? 'text-brand-red border-b-2 border-brand-red'
                    : 'text-gray-600 hover:text-brand-red'
                }`}
              >
                Our Mission
              </button>
              <button
                onClick={() => setActiveTab('values')}
                className={`pb-3 text-lg font-medium px-8 cursor-pointer transition-colors relative ${
                  activeTab === 'values'
                    ? 'text-brand-red border-b-2 border-brand-red'
                    : 'text-gray-600 hover:text-brand-red'
                }`}
              >
                Our Values
              </button>
            </div>

            {/* Tab Content */}
            <div className="pt-4">
              <p className="leading-relaxed">{tabContent[activeTab]}</p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {checkFeatures.map((feature, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-brand-red rounded-full flex items-center justify-center">
                    <svg
                      className="w-3 h-3 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="leading-tight">{feature.title}</h4>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Images Section */}
          <div className="relative">
            {/* Main image - Business meeting/consultation */}
            <div className="relative z-10">
              <div className="flex pb-12">
                <img
                  src={applyNow}
                  className="w-[30%]"
                  alt="Professional consultation meeting"
                />
              </div>
              <div className="flex absolute right-0 top-0 w-[50%]">
                <img
                  src={approachImage1}
                  alt="Professional consultation meeting"
                />
              </div>
              <div className="flex w-[65%]">
                {/* Replace this div with your actual image */}
                <img
                  src={approachImage2}
                  alt="Professional consultation meeting"
                />
              </div>
            </div>

            {/* Decorative dots pattern */}
            <div className="absolute bottom-[-2%] md:bottom-[2%] lg:bottom-[1%] right-[8%] md-right[21%] lg:right-[14%] z-10">
              <div className="grid grid-cols-8 gap-2">
                {Array.from({ length: 64 }, (_, i) => (
                  <div
                    key={i}
                    className="w-1 h-1 bg-brand-red rounded-full"
                  ></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default OurApproach;
