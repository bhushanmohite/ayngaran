import React from 'react';
import Subtitle from '../../ui/Subtitle/Subtitle';
import Title from '../../ui/Title/Title';
import iconMaid from '../../../assets/icons/icon-hire-maid.svg';
import iconMassage from '../../../assets/icons/icon-massage.svg';
import iconInfantCare from '../../../assets/icons/icon-infant-care.svg';
import iconElderCare from '../../../assets/icons/icon-elder-care.svg';
import iconTraining from '../../../assets/icons/icon-training.svg';
import iconEnglish from '../../../assets/icons/icon-english.svg';
import iconInsurance from '../../../assets/icons/icon-insurance.svg';
import iconPassport from '../../../assets/icons/icon-passport.svg';
import iconLodge from '../../../assets/icons/icon-lodge.svg';
import iconWork from '../../../assets/icons/icon-work.svg';
import iconHome from '../../../assets/icons/icon-home.svg';
import iconTransport from '../../../assets/icons/icon-transport.svg';

function Services() {
  const servicesData = [
    {
      id: 1,
      icon: iconMaid,
      title: 'Hiring Confinement Nannis',
      description:
        'We connect families with experienced confinement nannies who provide expert care during the crucial postpartum period.',
    },
    {
      id: 2,
      icon: iconMassage,
      title: 'Post / Prenatal Massage',
      description:
        'Our certified therapists offer relaxing and effective massages to support recovery after childbirth and ease discomfort during pregnancy.',
    },
    {
      id: 3,
      icon: iconInfantCare,
      title: 'Infant Care Course',
      description:
        'Our comprehensive course equips parents and caregivers with essential skills to care for newborns — from feeding and bathing to safety and soothing techniques.',
    },
    {
      id: 4,
      icon: iconElderCare,
      title: 'Elder Care Course',
      description:
        'This course equips caregivers to provide safe, respectful elderly care, including mobility support, hygiene, nutrition, and health monitoring.',
    },
    {
      id: 5,
      icon: iconTraining,
      title: 'Training & Integration Program (T.I.P.S)',
      description:
        'Essential skills and cultural guidance to help domestic helpers adapt smoothly and confidently to life in Singaporean homes.',
    },
    {
      id: 6,
      icon: iconEnglish,
      title: 'Basic English Course',
      description:
        'Foundational language skills to build confidence in daily communication, tailored for domestic helpers working in English-speaking homes.',
    },
    {
      id: 7,
      icon: iconHome,
      title: 'Send Maid Home',
      description:
        "We handle the full process of safely and efficiently arranging your helper's return home, including travel bookings and required documentation.",
    },
    {
      id: 8,
      icon: iconTransport,
      title: 'New Maid Arrival Transport & Administration',
      description:
        'Complete arrival support — from airport pickup to settling-in procedures and essential administrative tasks, all handled with care and efficiency.',
    },
    {
      id: 9,
      icon: iconInsurance,
      title: 'Health Screening and Insurance',
      description:
        'Ensure your domestic helper’s health and wellbeing with comprehensive health screenings and insurance plans tailored to their needs.',
    },
    {
      id: 10,
      icon: iconPassport,
      title: 'Maid Passport Renewal',
      description:
        'We take care of the entire passport renewal process — from embassy appointments to document submission — ensuring a smooth and timely update.',
    },
    {
      id: 11,
      icon: iconLodge,
      title: 'Approved Maid Hostel & Lodging',
      description:
        'Safe, clean, and MOM-compliant accommodation for helpers during transition periods, with essential amenities and supervised care.',
    },
    {
      id: 12,
      icon: iconWork,
      title: 'Work Permit Renewal',
      description:
        'We handle the full renewal process, including paperwork, submission, and follow-up — ensuring your helper stays compliant and stress-free.',
    },
  ];

  return (
    <section className="py-12 lg:py-18 bg-light-blue">
      <div className="container">
        <div className="mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-3">
              <Subtitle>OUR SERVICES</Subtitle>
              <Title>
                Tailored Support <br className="hidden lg:inline" /> for Your
                Home
              </Title>
            </div>

            <div className="text-gray-600 leading-[28px] max-w-3xl mx-auto lg:mx-0">
              <p>
                We offer a range of services to support families in Singapore
                with trained helpers, expert care, and the essential tools to
                make domestic life easier and more comfortable.
              </p>
            </div>
          </div>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {servicesData.map((service) => (
            <div
              key={service.id}
              className="group bg-white p-8 border border-gray-200 relative overflow-hidden transition-all duration-300 hover:border-brand-red"
            >
              <div className="absolute inset-0 bg-brand-red transform translate-y-[101%] group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>

              <div className="relative z-10">
                <div className="flex mb-6">
                  <div className="w-16 h-16 bg-brand-red rounded-full flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-white rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-300 ease-out origin-center"></div>
                    <img
                      src={service.icon}
                      alt={service.title}
                      className="m-auto relative z-10 w-9 invert group-hover:invert-0 transition duration-300"
                    />
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-brand-blue group-hover:text-white mb-3 leading-tight transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 group-hover:text-white leading-relaxed transition-colors duration-300">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
