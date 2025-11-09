import Subtitle from '../../ui/Subtitle/Subtitle';
import Title from '../../ui/Title/Title';
import PatternBg from '../../../assets/images/our-process-bg.svg';

function OurProcess() {
  const steps = [
    {
      srno: '01',
      title: 'Talk to Our Trusted Specialists',
      description:
        'Fill out a quick form or contact us directly. Let us know what kind of help you need and your preferences.',
    },
    {
      srno: '02',
      title: 'Choose the Ideal Domestic Helper',
      description:
        'Explore our wide range of carefully screened and trained maids from different countries, and choose the one that perfectly matches your household requirements.',
    },
    {
      srno: '03',
      title: 'We’ll Take Care of the Paperwork',
      description:
        'After you’ve selected your helper, we manage all the necessary documentation and immigration procedures to ensure a hassle-free hiring experience.',
    },
  ];

  return (
    <section
      className="py-12 lg:py-18 bg-light-blue"
      style={{
        backgroundImage: `url(${PatternBg})`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'bottom left',
        backgroundSize: 'cover',
      }}
    >
      <div className="container">
        {/* Header - Two Column Grid (like WhyChooseUs) */}
        <div className="mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left: Subtitle + Title */}
            <div className="space-y-3">
              <Subtitle>OUR PROCESS</Subtitle>
              <Title>
                Seamless Hiring, <br className="hidden md:inline" />
                Supportive Journey
              </Title>
            </div>

            {/* Right: Description */}
            <div className="text-gray-600 leading-[28px] max-w-3xl mx-auto lg:mx-0">
              <p>
                We simplify the hiring of domestic helpers in Singapore with a
                clear, stress-free journey. From consultation to arrival, we
                handle documentation, training, and MOM compliance. With full
                transparency and support, we ensure a smooth experience for all
                parties.
              </p>
            </div>
          </div>
        </div>

        {/* Process Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, index) => (
            <div
              key={index}
              className="group bg-white p-8 border border-gray-200 relative overflow-hidden transition-all duration-300 hover:border-brand-red"
            >
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-brand-red transform translate-y-[101%] group-hover:translate-y-0 transition-transform duration-300 ease-out z-0"></div>

              {/* Content */}
              <div className="relative z-10">
                <div className="flex mb-6">
                  <div className="w-16 h-16 bg-brand-red rounded-full flex items-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-white rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-300 ease-out origin-center"></div>
                    <span className="m-auto relative z-10 text-2xl text-white group-hover:text-brand-blue transition-colors font-bold">
                      {step.srno}
                    </span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-brand-blue group-hover:text-white mb-3 leading-tight transition-colors duration-300">
                  {step.title}
                </h3>
                <p className="text-gray-600 group-hover:text-white leading-relaxed transition-colors duration-300">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default OurProcess;
