import React, { useState, useEffect } from 'react';
import Subtitle from '../../ui/Subtitle/Subtitle';
import Title from '../../ui/Title/Title';
import iconQuotes from '../../../assets/icons/icon-quotes.png';

function Testimonials() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [cardsPerSlide, setCardsPerSlide] = useState(3);

  const testimonials = [
    {
      title: 'Smooth and stress-free process!',
      content:
        'We needed a helper urgently and were amazed at how quickly the team responded. They guided us through every step and made the process seamless.',
      author: 'Mrs. Lim, Tampines',
    },
    {
      title: 'Truly caring and professional service.',
      content:
        "The agency didn't just place a helper with us — they made sure she was the right fit for our family. Even after placement, they stayed in touch to check in. Great service!",
      author: 'Mr. Ravi, Bukit Batok',
    },
    {
      title: 'Reliable and affordable agency',
      content:
        "We were looking for a trustworthy maid agency with reasonable fees, and we're so glad we found them. The entire experience was smooth, transparent, and well-handled.",
      author: 'Ms. Tan, Hougang',
    },
    {
      title: 'Exceptional support throughout',
      content:
        'From the initial consultation to the final placement, the team was incredibly supportive and professional. They really understand what families need.',
      author: 'Mr. Wong, Jurong',
    },
    {
      title: 'Quick and efficient service',
      content:
        'I was impressed by how quickly they found us a suitable helper. The matching process was thorough and the communication was excellent throughout.',
      author: 'Mrs. Chen, Bedok',
    },
    {
      title: 'Outstanding follow-up care',
      content:
        'What sets them apart is their commitment to follow-up. They checked on us regularly to ensure everything was going well with our helper.',
      author: 'Mr. Kumar, Clementi',
    },
    {
      title: 'Professional and trustworthy',
      content:
        "The team's professionalism and transparency gave us confidence from day one. They handled all the paperwork efficiently and kept us informed at every step.",
      author: 'Mrs. Soh, Toa Payoh',
    },
    {
      title: 'Perfect match for our family',
      content:
        "They took the time to understand our specific needs and found us a helper who fits perfectly with our family dynamics. Couldn't be happier!",
      author: 'Mr. Lim, Pasir Ris',
    },
    {
      title: 'Value for money service',
      content:
        'Great service at competitive rates. The quality of support we received far exceeded our expectations. Highly recommend to other families.',
      author: 'Ms. Ng, Woodlands',
    },
  ];

  // Responsive: determine cards per slide
  useEffect(() => {
    const handleResize = () => {
      setCardsPerSlide(window.innerWidth < 1024 ? 1 : 3);
    };
    handleResize(); // initial check
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlay) return;

    const interval = setInterval(() => {
      setCurrentSlide(
        (prev) => (prev + 1) % Math.ceil(testimonials.length / cardsPerSlide)
      );
    }, 6000);

    return () => clearInterval(interval);
  }, [isAutoPlay, cardsPerSlide, testimonials.length]);

  const handleDotClick = (index) => {
    setCurrentSlide(index);
    setIsAutoPlay(false);
    setTimeout(() => setIsAutoPlay(true), 10000);
  };

  // Split testimonials into slides based on cardsPerSlide
  const slides = [];
  for (let i = 0; i < testimonials.length; i += cardsPerSlide) {
    slides.push(testimonials.slice(i, i + cardsPerSlide));
  }

  return (
    <section className="py-16 lg:py-18">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          <div className="space-y-4">
            <Subtitle>CLIENT TESTIMONIALS</Subtitle>
            <Title>
              What Customers Saying <br />
              About Ayngaran
            </Title>
          </div>
          <div className="lg:pt-4">
            <p className="text-gray-600 text-lg leading-relaxed">
              We take pride in connecting families with dependable, well-trained
              domestic helpers. Our commitment to quality service and ongoing
              support has earned the trust of our clients — and their words say
              it best.
            </p>
          </div>
        </div>

        {/* Testimonials Slider */}
        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {slides.map((slideGroup, slideIndex) => (
              <div key={slideIndex} className="flex-shrink-0 w-full px-2">
                <div
                  className={`grid gap-6 ${
                    cardsPerSlide === 1
                      ? 'grid-cols-1'
                      : 'md:grid-cols-2 lg:grid-cols-3'
                  }`}
                >
                  {slideGroup.map((testimonial, index) => (
                    <div
                      key={index}
                      className="bg-light-blue p-6 border border-gray-200 h-full"
                    >
                      <img
                        src={iconQuotes}
                        alt="Quote Icon"
                        className="w-10 mb-2"
                      />
                      <h3 className="font-semibold text-lg text-brand-blue mb-4">
                        {testimonial.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed mb-4">
                        {testimonial.content}
                      </p>
                      <div className="border-t border-gray-100 pt-2">
                        <p className="text-md font-medium text-brand-blue">
                          — {testimonial.author}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center mt-8 space-x-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 border border-brand-red ${
                currentSlide === index
                  ? 'bg-brand-red scale-110'
                  : 'bg-white hover:bg-brand-red'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
