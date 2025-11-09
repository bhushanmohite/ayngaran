import React from 'react';
import Subtitle from '../../ui/Subtitle/Subtitle';
import Title from '../../ui/Title/Title';
import Button from '../../ui/Button/Button';
import Helper from '../../../../public/helper.jpg';
import CountryCircle from '../../../../public/hero-country-circle-img.png';
import CountryCircleWebp from '../../../../public/hero-country-circle-img.webp';
import './HomeBanner.css';

const HomeBanner = () => {
  return (
    <div className="py-12 lg:pt-14 lg:pb-24 bg-light-blue overflow-hidden">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* ==== LEFT CONTENT ==== */}
          <div className="mb-0 space-y-6 text-center lg:text-left">
            <Subtitle className="lg:text-[18px]">
              Most Affordable Maid Agency In Singapore
            </Subtitle>
            <Title className="lg:text-[48px] pb-3 leading-tight">
              Well Trained Domestic
              <br /> Helpers Serving Your
              <br /> Family's Needs
            </Title>
            <div className="flex justify-center lg:justify-start">
              <Button href="/services">Discover Services</Button>
            </div>
          </div>

          {/* ==== RIGHT CONTENT ==== */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative z-10">
              {/* Outer rotating circle image */}
              <div className="relative w-100 h-100 sm:w-72 sm:h-72 md:w-96 md:h-96 lg:w-[520px] lg:h-[520px]">
                <picture>
                  <source srcSet={CountryCircleWebp} type="image/webp" />
                  <img
                    src={CountryCircle}
                    alt="Decorative circular background"
                    className="w-full h-full object-contain animate-spin-slow"
                    loading="lazy"
                    fetchPriority="high"
                  />
                </picture>

                {/* Inner main helper image */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-70 h-70 sm:w-52 sm:h-52 md:w-64 md:h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden flex items-center justify-center shadow-md">
                    <img
                      src={Helper}
                      alt="Professional domestic helper ready to serve your family"
                      className="w-full h-full object-cover"
                      fetchPriority="high"
                      loading="eager"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeBanner;
