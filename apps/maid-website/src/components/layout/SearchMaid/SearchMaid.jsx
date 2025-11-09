import React, { useState } from 'react';
import profile from '../../../assets/images/default-profile.jpg';
import baby from '../../../assets/icons/baby.png';
import children from '../../../assets/icons/children.png';
import elderly from '../../../assets/icons/elderly.png';
import petCare from '../../../assets/icons/pet-care.png';
import housework from '../../../assets/icons/housework.png';
import cooking from '../../../assets/icons/cooking.png';
import indiaFlag from '../../../assets/icons/icon-ind.png';

function SearchMaid({ className = '' }) {
  const [filters, setFilters] = useState({
    country: [],
    salaryRange: [400, 9999],
    skills: [],
    language: [],
    age: [],
    typeOfMaid: [],
  });

  const [showFilters, setShowFilters] = useState(false);

  const maids = [
    {
      id: 1,
      image: profile,
      name: 'RAMESH KOKILA',
      country: 'India',
      age: 32,
      height: '161 cm',
      weight: '62 Kg',
      experience: 'Singapore',
      skills: [baby, children, elderly, petCare, housework, cooking],
    },
    {
      id: 2,
      image: profile,
      name: 'RAMESH KOKILA',
      country: 'India',
      age: 32,
      height: '161 cm',
      weight: '62 Kg',
      experience: 'Singapore',
      skills: [baby, children, elderly, petCare, housework, cooking],
    },
    {
      id: 3,
      image: profile,
      name: 'RAMESH KOKILA',
      country: 'India',
      age: 32,
      height: '161 cm',
      weight: '62 Kg',
      experience: 'Singapore',
      skills: [baby, children, elderly, petCare, housework, cooking],
    },
    {
      id: 4,
      image: profile,
      name: 'RAMESH KOKILA',
      country: 'India',
      age: 32,
      height: '161 cm',
      weight: '62 Kg',
      experience: 'Singapore',
      skills: [baby, children, elderly, petCare, housework, cooking],
    },
  ];

  const handleCheckboxChange = (category, value) => {
    setFilters((prev) => ({
      ...prev,
      [category]: prev[category].includes(value)
        ? prev[category].filter((item) => item !== value)
        : [...prev[category], value],
    }));
  };

  return (
    <section className={`py-12 md:py-16 bg-gray-50 ${className}`}>
      <div className="container mx-auto px-4">
        <div className="grid xl:grid-cols-[280px_1fr] gap-8">
          {/* ==== Filters Sidebar / Mobile Dropdown ==== */}
          <div>
            {/* Mobile Filter Button */}
            <div className="block xl:hidden xl:mb-6">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="w-full bg-brand-red text-white font-semibold py-3 rounded-md text-center transition-colors duration-200 hover:bg-brand-blue"
              >
                {showFilters ? 'Hide Filters' : 'Show Filters'}
              </button>
            </div>

            {/* Filters Container */}
            <div
              className={`bg-white p-6 rounded-md shadow-sm transition-all duration-300 ease-in-out ${
                showFilters
                  ? 'block opacity-100 translate-y-0'
                  : 'hidden opacity-0 -translate-y-2'
              } xl:block xl:opacity-100 xl:translate-y-0 xl:sticky xl:top-4 xl:h-fit`}
            >
              <h2 className="text-xl font-bold text-gray-900 mb-6">FILTERS</h2>

              {/* Country Filter */}
              <div className="mb-8">
                <h3 className="text-base font-bold text-gray-700 mb-4">
                  COUNTRY
                </h3>
                <div className="space-y-3">
                  {[
                    'India',
                    'Indonesia',
                    'Myanmar',
                    'Philippines',
                    'Srilanka',
                  ].map((country) => (
                    <label
                      key={country}
                      className="flex items-center cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={filters.country.includes(country)}
                        onChange={() =>
                          handleCheckboxChange('country', country)
                        }
                        className="w-4 h-4 text-brand-red border-gray-300 focus:ring-brand-red cursor-pointer"
                      />
                      <span className="ml-3 text-gray-700">{country}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Skills Filter */}
              <div className="mb-8">
                <h3 className="text-base font-bold text-gray-700 mb-4">
                  SKILLS
                </h3>
                <div className="space-y-3">
                  {[
                    { label: 'Babysitting', icon: baby },
                    { label: 'Child Care', icon: children },
                    { label: 'Elderly Care', icon: elderly },
                    { label: 'Pet Care', icon: petCare },
                    { label: 'Housework', icon: housework },
                    { label: 'Cooking', icon: cooking },
                  ].map((skill) => (
                    <label
                      key={skill.label}
                      className="flex items-center cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={filters.skills.includes(skill.label)}
                        onChange={() =>
                          handleCheckboxChange('skills', skill.label)
                        }
                        className="w-4 h-4 text-brand-red border-gray-300 focus:ring-brand-red cursor-pointer"
                      />
                      <img
                        src={skill.icon}
                        alt={skill.label}
                        className="ml-3 w-6 h-6 object-contain"
                      />
                      <span className="ml-2 text-gray-700">{skill.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Language Filter */}
              <div className="mb-8">
                <h3 className="text-base font-bold text-gray-700 mb-4">
                  LANGUAGE
                </h3>
                <div className="space-y-3">
                  {[
                    'English',
                    'Mandarin-Chinese',
                    'Bahasa Indonesia',
                    'Malay',
                    'Hindi',
                    'Tamil',
                    'Telugu',
                    'Punjabi',
                    'Tagalog',
                    'Burmese',
                    'Malayalam',
                    'Mizo',
                    'Arabic',
                    'Nepali',
                    'Singalese',
                  ].map((language) => (
                    <label
                      key={language}
                      className="flex items-center cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={filters.language.includes(language)}
                        onChange={() =>
                          handleCheckboxChange('language', language)
                        }
                        className="w-4 h-4 text-brand-red border-gray-300 focus:ring-brand-red cursor-pointer"
                      />
                      <span className="ml-3 text-gray-700">{language}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Age Filter */}
              <div className="mb-8">
                <h3 className="text-base font-bold text-gray-700 mb-4">AGE</h3>
                <div className="space-y-3">
                  {['21-30', '31-40', '41-50', '50 and Above'].map((age) => (
                    <label
                      key={age}
                      className="flex items-center cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={filters.age.includes(age)}
                        onChange={() => handleCheckboxChange('age', age)}
                        className="w-4 h-4 text-brand-red border-gray-300 focus:ring-brand-red cursor-pointer"
                      />
                      <span className="ml-3 text-gray-700">{age}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Type of Maid Filter */}
              <div className="mb-8">
                <h3 className="text-base font-bold text-gray-700 mb-4">
                  TYPE OF MAID
                </h3>
                <div className="space-y-3">
                  {['New/Fresh', 'Transfer', 'Experienced', 'Ex-Singapore'].map(
                    (type) => (
                      <label
                        key={type}
                        className="flex items-center cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={filters.typeOfMaid.includes(type)}
                          onChange={() =>
                            handleCheckboxChange('typeOfMaid', type)
                          }
                          className="w-4 h-4 text-brand-red border-gray-300 focus:ring-brand-red cursor-pointer"
                        />
                        <span className="ml-3 text-gray-700">{type}</span>
                      </label>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* ==== Maid Cards Grid ==== */}
          <div>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
              {maids.map((maid) => (
                <div
                  key={maid.id}
                  className="group relative bg-white border border-gray-200 overflow-hidden transition-all duration-300 hover:border-brand-red hover:shadow-lg cursor-pointer"
                  onClick={() => (window.location.href = '/login')} // Mobile/iPad full card click
                >
                  {/* Desktop Hover overlay */}
                  <div className="hidden xl:flex absolute inset-0 bg-brand-red bg-opacity-95 flex-col items-center justify-center text-center px-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-20">
                    <p className="text-white mb-4 font-medium">
                      Login to view full profile
                    </p>
                    <a
                      href="/login"
                      className="relative border border-white bg-white text-brand-red font-bold px-8 py-3 inline-block overflow-hidden transition-all duration-300 text-md hover:bg-brand-red hover:text-white active:scale-95"
                    >
                      Login
                    </a>
                  </div>

                  {/* Card Content */}
                  <div className="relative z-10">
                    {/* Image Section */}
                    <div className="relative p-3 md:p-5 pb-0 md:pb-0">
                      <div className="absolute top-6 right-6 w-8 md:w-10 h-8 md:h-10 rounded-full overflow-hidden border-2 border-white shadow-md z-10">
                        <img
                          src={indiaFlag}
                          alt={maid.country}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <img
                        src={maid.image}
                        alt={maid.name}
                        className="w-full h-40 md:h-65 object-cover rounded-md bg-gray-100"
                      />
                    </div>

                    {/* Maid Details */}
                    <div className="p-3 md:p-5">
                      <h3 className="text-lg font-bold text-brand-blue group-hover:text-brand-red transition-colors duration-200 mb-4">
                        {maid.name}
                      </h3>

                      <div className="space-y-2 mb-4">
                        <div className="flex justify-between text-sm flex-wrap">
                          <span className="text-gray-600 font-bold">Age</span>
                          <span className="text-gray-900">{maid.age}</span>
                        </div>
                        <div className="flex justify-between text-sm flex-wrap">
                          <span className="text-gray-600 font-bold">
                            Height
                          </span>
                          <span className="text-gray-900">{maid.height}</span>
                        </div>
                        <div className="flex justify-between text-sm flex-wrap">
                          <span className="text-gray-600 font-bold">
                            Weight
                          </span>
                          <span className="text-gray-900">{maid.weight}</span>
                        </div>
                        <div className="flex justify-between text-sm flex-wrap">
                          <span className="text-gray-600 font-bold">
                            Experience
                          </span>
                          <span className="text-gray-900">
                            {maid.experience}
                          </span>
                        </div>
                      </div>

                      {/* Skills */}
                      <div className="border-t border-gray-200 pt-4">
                        <p className="text-sm text-gray-600 font-medium mb-3">
                          Skills
                        </p>
                        <div className="flex items-center gap-3 flex-wrap">
                          {maid.skills.map((skill, index) => (
                            <img
                              key={index}
                              src={skill}
                              alt={`Skill ${index + 1}`}
                              className="w-6 h-6 object-contain"
                            />
                          ))}
                        </div>
                      </div>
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

export default SearchMaid;
