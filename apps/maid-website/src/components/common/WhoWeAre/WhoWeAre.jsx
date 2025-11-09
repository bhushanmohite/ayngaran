import { useLocation } from 'react-router-dom';
import whoWeAre from '../../../assets/images/who-we-are.jpg';
import whoWeAreAvif from '../../../assets/images/who-we-are.avif';
import whoWeAreWebp from '../../../assets/images/who-we-are.webp';
import whoWeAre2 from '../../../assets/images/who-we-are-2.jpg';
import whoWeAre2Avif from '../../../assets/images/who-we-are-2.avif';
import whoWeAre2Webp from '../../../assets/images/who-we-are-2.webp';
import Subtitle from '../../ui/Subtitle/Subtitle';
import Title from '../../ui/Title/Title';
import Button from '../../ui/Button/Button';
import OptimizedImage from '../OptimizedImage/OptimizedImage';

function WhoWeAre() {
  const location = useLocation();
  const isAboutPage = location.pathname === '/about-us';

  return (
    <section className="py-12 lg:pt-18 lg:pb-[110px]">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-y-24 lg:gap-y-10 gap-x-6 items-center">
          {/* Images Section */}
          <div className="relative">
            <div className="relative z-10">
              <OptimizedImage
                src={whoWeAre}
                webpSrc={whoWeAreWebp}
                avifSrc={whoWeAreAvif}
                alt="Professional domestic helper"
                loading="lazy"
                className="w-[90%] object-cover md:object-top md:h-[500px] lg:h-auto"
              />
            </div>

            <div className="absolute bottom-[-65px] right-0 z-20">
              <OptimizedImage
                src={whoWeAre2}
                webpSrc={whoWeAre2Webp}
                avifSrc={whoWeAre2Avif}
                alt="Cleaning helper at work"
                loading="lazy"
                className="max-w-[300px] h-auto object-cover border-10 border-white"
              />
            </div>
          </div>

          {/* Content Section */}
          <div className="space-y-3">
            <Subtitle>WHO WE ARE</Subtitle>
            <Title>
              Trusted Partners in Domestic <br className="hidden lg:inline" />
              Helper Solutions
            </Title>

            <div className="space-y-4 text-gray-600 leading-[28px]">
              <p>
                At Ayngaran, we're committed to creating meaningful and reliable
                connections between families and domestic helpers. We believe
                that the right match can make a world of difference — not just
                in daily chores, but in building a supportive and harmonious
                home environment.
              </p>

              <p>
                We specialize in sourcing and placing dedicated, well-trained
                domestic helpers from countries including Indonesia,
                Philippines, Myanmar, Srilanka and India. Each candidate goes
                through a thorough screening and preparation process to ensure
                they are ready to meet the unique needs of every household in
                Singapore.
              </p>

              <p>
                Whether you're looking for a helping hand to manage your home,
                or you're a domestic helper seeking the right opportunity, we're
                here to guide you every step of the way — with professionalism,
                transparency, and care.
              </p>

              {/* Extra content visible only on About page */}
              {isAboutPage && (
                <p>
                  We also understand that some families may require more
                  specialized support — whether it’s caring for young children,
                  the elderly, or individuals with specific medical needs.
                  That’s why we provide experienced and compassionate nannies
                  and trained caregivers, including nurses, who are equipped to
                  offer attentive and professional care. These specialists are
                  carefully selected and prepared to handle the unique
                  responsibilities that come with such roles, ensuring peace of
                  mind and quality care for your loved ones.
                </p>
              )}
            </div>

            {/* Hide button on About page */}
            {!isAboutPage && (
              <div className="pt-4">
                <Button href="/about-us">Find Out More</Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhoWeAre;
