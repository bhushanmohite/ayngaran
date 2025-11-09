import Subtitle from '../../ui/Subtitle/Subtitle';
import Title from '../../ui/Title/Title';
import iconPhone from '../../../assets/icons/icon-phone.svg';
import iconEmail from '../../../assets/icons/icon-email.svg';
import iconAddress from '../../../assets/icons/icon-address.svg';
import iconTime from '../../../assets/icons/icon-time2.svg';

function ContactDetails() {
  const contactInfo = [
    {
      icon: iconPhone,
      title: 'Contact',
      description: '+65 9755 2355\n+65 9661 5923\n+65 6295 0703',
    },
    {
      icon: iconEmail,
      title: 'Email',
      description: 'ayngaran.ea@gmail.com',
    },
    {
      icon: iconAddress,
      title: 'Address',
      description: '109A Rowell Road,\nSingapore-208033',
    },
    {
      icon: iconTime,
      title: 'Time',
      description: 'Mon - Fri, 10 AM - 6 PM\nWeekends by appointment only',
    },
  ];

  return (
    <section className="py-12 lg:py-18 bg-light-blue">
      <div className="container">
        {/* Contact cards - Single Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {contactInfo.map((contact, index) => {
            return (
              <div
                key={index}
                className="group bg-white p-8 border border-gray-200 relative overflow-hidden transition-all duration-300 hover:border-brand-red"
              >
                {/* Hover overlay that slides up from bottom */}
                <div className="absolute inset-0 bg-brand-red transform translate-y-[101%] group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>

                {/* Content wrapper with relative positioning */}
                <div className="relative z-10">
                  <div className="flex mb-6">
                    <div className="w-16 h-16 bg-brand-red rounded-full flex items-center relative overflow-hidden">
                      {/* Background color transition with zoom effect */}
                      <div className="absolute inset-0 bg-white rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-300 ease-out origin-center"></div>
                      <span className="m-auto relative z-10">
                        <img
                          src={contact.icon}
                          alt={contact.title}
                          className="w-9 invert group-hover:invert-0 transition-all duration-300"
                        />
                      </span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-brand-blue group-hover:text-white mb-3 leading-tight transition-colors duration-300">
                      {contact.title}
                    </h3>
                    <p className="text-gray-600 group-hover:text-white leading-relaxed transition-colors duration-300 whitespace-pre-line">
                      {contact.description}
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

export default ContactDetails;
