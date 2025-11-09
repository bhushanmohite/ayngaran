import React, { useState } from 'react';
import profile from '../../../assets/images/default-profile.jpg';
import baby from '../../../assets/icons/baby.png';
import children from '../../../assets/icons/children.png';
import elderly from '../../../assets/icons/elderly.png';
import petCare from '../../../assets/icons/pet-care.png';
import housework from '../../../assets/icons/housework.png';
import cooking from '../../../assets/icons/cooking.png';
import indiaFlag from '../../../assets/icons/icon-ind.png';

function MaidDetail({ className = '' }) {
  const [activeTab, setActiveTab] = useState('profile');

  // Sample data - replace with props or API data
  const maidData = {
    image: '/api/placeholder/400/500',
    location: 'KOODALUR, INDIA',
    name: 'Ramesh Kokila',
    age: 32,
    badge: 'EX-Singapore',
    expectedSalary: 550,
    description:
      'Experienced domestic helper from Koodalur, India with proven expertise in childcare and elderly care. Married mother of 2 with 12th grade education. Available immediately for full-time work with 2 days off preference. Ex-Singapore helper ready to provide comprehensive household support.',
    skills: [
      { icon: baby, label: 'Infant care' },
      { icon: children, label: 'Child care' },
      { icon: petCare, label: 'Pet care' },
      { icon: cooking, label: 'Cooking' },
      { icon: housework, label: 'House keeping' },
      { icon: elderly, label: 'Elderly care' },
    ],
    profile: {
      dateOfBirth: '25/01/1993',
      placeOfBirth: 'Koodalur',
      nationality: 'Indian',
      religion: 'Hindu',
      height: '161 cm',
      weight: '58 Kg',
      maritalStatus: 'Indian',
      children: '2',
      education: 'Indian',
      language: 'Tamil',
    },
    willingness: [
      {
        question: 'Willing to work on off-days with compensation?',
        answer: 'Yes',
        isPositive: true,
      },
      {
        question: 'Number of off-days per month',
        answer: '2 days',
        isPositive: null,
      },
      { question: 'Able to handle pork?', answer: 'No', isPositive: false },
      { question: 'Able to eat pork?', answer: 'No', isPositive: false },
      { question: 'Able to handle beef?', answer: 'Yes', isPositive: true },
      { question: 'Able to eat beef?', answer: 'No', isPositive: false },
      { question: 'Able to care for pets?', answer: 'Yes', isPositive: true },
      { question: 'Able to wash car?', answer: 'No', isPositive: false },
      {
        question: 'Able to do gardening works?',
        answer: 'Yes',
        isPositive: true,
      },
    ],
    employmentHistory: [
      {
        date: '24-10-2019 To 30-12-2023',
        country: 'Singapore',
        employer: 'Indian',
        duties: 'General Housework,Cooking',
      },
      {
        date: '01-01-2024 To 31-12-2024',
        country: 'Singapore',
        employer: 'Chinese',
        duties:
          'Cooking, General household, Taking care of elderly, person with special needs',
      },
      {
        date: '01-01-2025 To Present',
        country: 'Singapore',
        employer: 'Indian',
        duties:
          'Cooking, General household, Taking care of child, elderly, person with special needs',
      },
    ],
  };

  return (
    <section className={`py-16 lg:py-20 bg-white ${className}`}>
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Top Section - Image and Details */}
          <div className="grid lg:grid-cols-[350px_1fr] gap-8 lg:gap-12 mb-12">
            {/* Left - Image */}
            <div className="bg-gray-100">
              <img
                src={maidData.image}
                alt={maidData.name}
                className="w-full h-[450px] object-cover"
                onError={(e) => {
                  e.target.onerror = null; // prevent infinite loop if default image fails
                  e.target.src = profile; // fallback image
                }}
              />
            </div>

            {/* Right - Details */}
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-brand-red text-sm font-semibold tracking-wider uppercase">
                    {maidData.location.split(',')[0]}
                  </span>
                  <img
                    src={indiaFlag}
                    alt="India"
                    className="w-8 h-8 object-contain"
                  />
                </div>
                <h1 className="text-3xl lg:text-4xl font-bold text-brand-blue mb-3">
                  {maidData.name}
                </h1>
                <p className="text-gray-600 text-lg mb-4">
                  {maidData.age} years old
                </p>
                <span className="inline-block bg-brand-red text-white px-4 py-2 text-sm font-semibold">
                  {maidData.badge}
                </span>
              </div>

              <div>
                <p className="text-gray-600 text-lg font-medium mb-1">
                  Expected Salary
                </p>
                <p className="text-brand-red text-3xl font-bold">
                  ${maidData.expectedSalary}
                </p>
              </div>

              <div>
                <h3 className="text-lg text-gray-600 font-medium mb-2">
                  Description
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {maidData.description}
                </p>
              </div>
            </div>
          </div>

          {/* Skills Section */}
          <div className="mb-12">
            <h3 className="text-lg text-gray-600 font-medium mb-6">
              My Skills
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {maidData.skills.map((skill, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <img
                    src={skill.icon}
                    alt={skill.label}
                    className="w-8 h-8 object-contain"
                  />
                  <span className="text-gray-600 font-medium">
                    {skill.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Tabs */}
          <div className="border-b border-gray-200 mb-8">
            <div className="flex md:space-x-8">
              <button
                onClick={() => setActiveTab('profile')}
                className={`pb-4 px-5 font-semibold transition-colors border-b-2 cursor-pointer ${
                  activeTab === 'profile'
                    ? 'border-brand-red text-brand-red'
                    : 'border-transparent text-gray-600 hover:text-brand-red'
                }`}
              >
                Profile
              </button>

              <button
                onClick={() => setActiveTab('willingness')}
                className={`pb-4 px-5 font-semibold transition-colors border-b-2 cursor-pointer ${
                  activeTab === 'willingness'
                    ? 'border-brand-red text-brand-red'
                    : 'border-transparent text-gray-600 hover:text-brand-red'
                }`}
              >
                Willingness
              </button>

              <button
                onClick={() => setActiveTab('employment')}
                className={`pb-4 px-5 font-semibold transition-colors border-b-2 cursor-pointer ${
                  activeTab === 'employment'
                    ? 'border-brand-red text-brand-red'
                    : 'border-transparent text-gray-600 hover:text-brand-red'
                }`}
              >
                Employment History
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="bg-white">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <ul className="grid grid-cols-1 lg:grid-cols-2 gap-x-20 gap-y-2">
                {/* Example with justify-between */}
                <li className="flex items-center py-2">
                  <span className="text-gray-600 font-medium min-w-[200px]">
                    Date Of Birth:
                  </span>
                  <span className="text-gray-600">
                    {maidData.profile.dateOfBirth}
                  </span>
                </li>

                {/* Inline with min-width */}
                <li className="flex items-center py-2">
                  <span className="text-gray-600 font-medium min-w-[200px]">
                    Place of Birth:
                  </span>
                  <span className="text-gray-600">
                    {maidData.profile.placeOfBirth}
                  </span>
                </li>

                <li className="flex items-center py-2">
                  <span className="text-gray-600 font-medium min-w-[200px]">
                    Nationality:
                  </span>
                  <span className="text-gray-600">
                    {maidData.profile.nationality}
                  </span>
                </li>

                <li className="flex items-center py-2">
                  <span className="text-gray-600 font-medium min-w-[200px]">
                    Religion:
                  </span>
                  <span className="text-gray-600">
                    {maidData.profile.religion}
                  </span>
                </li>

                {/* Another justify-between example */}
                <li className="flex items-center py-2">
                  <span className="text-gray-600 font-medium min-w-[200px]">
                    Height:
                  </span>
                  <span className="text-gray-600">
                    {maidData.profile.height}
                  </span>
                </li>

                <li className="flex items-center py-2">
                  <span className="text-gray-600 font-medium min-w-[200px]">
                    Weight:
                  </span>
                  <span className="text-gray-600">
                    {maidData.profile.weight}
                  </span>
                </li>

                <li className="flex items-center py-2">
                  <span className="text-gray-600 font-medium min-w-[200px]">
                    Marital Status:
                  </span>
                  <span className="text-gray-600">
                    {maidData.profile.maritalStatus}
                  </span>
                </li>

                <li className="flex items-center py-2">
                  <span className="text-gray-600 font-medium min-w-[200px]">
                    Children:
                  </span>
                  <span className="text-gray-600">
                    {maidData.profile.children}
                  </span>
                </li>

                <li className="flex items-center py-2">
                  <span className="text-gray-600 font-medium min-w-[200px]">
                    Education:
                  </span>
                  <span className="text-gray-600">
                    {maidData.profile.education}
                  </span>
                </li>

                <li className="flex items-center py-2">
                  <span className="text-gray-600 font-medium min-w-[200px]">
                    Language:
                  </span>
                  <span className="text-gray-600">
                    {maidData.profile.language}
                  </span>
                </li>
              </ul>
            )}

            {/* Willingness Tab */}
            {activeTab === 'willingness' && (
              <ul className="grid grid-cols-1 lg:grid-cols-2 gap-x-20 gap-y-2">
                {maidData.willingness.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start justify-between py-2 gap-[30px]"
                  >
                    <span className="text-gray-600 font-medium max-w-[80vw] md:min-w-[350px] break-words">
                      {item.question}
                    </span>
                    <span
                      className={`font-semibold ${
                        item.isPositive === true
                          ? 'text-green-600'
                          : item.isPositive === false
                          ? 'text-red-600'
                          : 'text-gray-600'
                      }`}
                    >
                      {item.answer}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            {/* Employment History Tab */}
            {activeTab === 'employment' && (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-gray-200">
                      <th className="text-left py-4 px-4 text-gray-600 font-semibold min-w-[150px] md:min-w-0">
                        Date
                      </th>
                      <th className="text-left py-4 px-4 text-gray-600 font-semibold">
                        Country
                      </th>
                      <th className="text-left py-4 px-4 text-gray-600 font-semibold">
                        Employer
                      </th>
                      <th className="text-left py-4 px-4 text-gray-600 font-semibold">
                        Work Duties
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {maidData.employmentHistory.map((job, index) => (
                      <tr key={index} className="border-b border-gray-200">
                        <td className="py-4 px-4 text-gray-700">{job.date}</td>
                        <td className="py-4 px-4 text-gray-700">
                          {job.country}
                        </td>
                        <td className="py-4 px-4 text-gray-700">
                          {job.employer}
                        </td>
                        <td className="py-4 px-4 text-gray-700">
                          {job.duties}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default MaidDetail;
