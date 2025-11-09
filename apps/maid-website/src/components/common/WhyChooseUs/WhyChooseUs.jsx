import Subtitle from '../../ui/Subtitle/Subtitle';
import Title from '../../ui/Title/Title';
import iconCleaning from '../../../assets/icons/icon-cleaning.svg';
import iconHandshake from '../../../assets/icons/icon-handshake.svg';
import iconService from '../../../assets/icons/icon-service.svg';
import iconCare from '../../../assets/icons/icon-care.svg';

function WhyChooseUs() {
  const features = [
    {
      icon: iconHandshake,
      title: 'Trusted by Families, Chosen for Service',
      description:
        'Affordable, reliable, and transparent from start to finish. We match families with trained helpers quickly and with care.',
    },
    {
      icon: iconCleaning,
      title: 'Your Trusted Maid Hiring Partner',
      description:
        'No hidden fees, just honest and efficient service. We make hiring fast, simple, and worry-free.',
    },
    {
      icon: iconService,
      title: 'Service That Works for You',
      description:
        "Fast placements, unlimited replacements, and full support. We're here when you need us — before and after hiring.",
    },
    {
      icon: iconCare,
      title: 'Where Care Meets Value',
      description:
        'Reliable helpers, affordable fees, and outstanding service. We focus on long-term satisfaction, not just fast placement.',
    },
  ];

  return (
    <section className="py-12 lg:py-18 bg-light-blue">
      <div className="container">
        {/* Header Section - Full Width */}
        <div className="mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left side: Subtitle + Title */}
            <div className="space-y-3">
              <Subtitle>WHY CHOOSE US</Subtitle>
              <Title>
                A Helping Hand <br className="hidden lg:inline" /> You Can Count
                On
              </Title>
            </div>

            {/* Right side: Description */}
            <div className="text-gray-600 leading-[28px] max-w-3xl mx-auto lg:mx-0">
              <p>
                We provide dedicated and trained domestic helpers to support
                your household needs. Our reliable and carefully screened
                helpers are matched to ensure the best fit for your family.
              </p>
            </div>
          </div>
        </div>

        {/* Feature cards - Single Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            return (
              <div
                key={index}
                className="group bg-white p-8 border border-gray-200 relative overflow-hidden transition-all duration-300 hover:border-brand-red"
              >
                {/* Hover overlay that slides up from bottom */}
                <div className="absolute inset-0 bg-brand-red transform translate-y-[101%] group-hover:translate-y-0 transition-transform duration-300 ease-out z-0"></div>

                {/* Content wrapper with relative positioning */}
                <div className="relative z-10">
                  <div className="flex mb-6">
                    <div className="w-16 h-16 bg-brand-red rounded-full flex items-center relative overflow-hidden">
                      {/* Background color transition with zoom effect */}
                      <div className="absolute inset-0 bg-white rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-300 ease-out origin-center"></div>
                      <span className="m-auto relative z-10">
                        <img
                          src={feature.icon}
                          alt={feature.title}
                          className={`${
                            index === 0 || index === 2 ? 'w-11' : 'w-9'
                          } invert group-hover:invert-0 transition-all duration-300`}
                        />
                      </span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-brand-blue group-hover:text-white mb-3 leading-tight transition-colors duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 group-hover:text-white leading-relaxed transition-colors duration-300">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
