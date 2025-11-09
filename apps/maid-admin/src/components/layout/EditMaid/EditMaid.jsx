import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Button from '../../ui/Button/Button';

export default function EditMaid() {
  const location = useLocation();
  const navigate = useNavigate();

  // ------------------ DUMMY DATA ------------------
  const dummyMaid = {
    id: 1,
    name: 'Maria Lopez',
    age: '28',
    expectedSalary: '650',
    height: '160 cm',
    weight: '55 kg',
    nationality: 'Filipino',
    religion: 'Christian',
    maritalStatus: 'Single',
    children: 'None',
    education: 'High School Graduate',
    language: 'English, Tagalog',
    country: 'Philippines',
    type: 'Full-time',
    placeOfBirth: 'Manila',
    description:
      'Experienced domestic helper with 4+ years experience in childcare, cooking, and general housekeeping. Very patient and hardworking.',
    offDaysWithCompensation: 'Yes',
    offDaysPerMonth: '2',
    handlePork: 'Yes',
    eatPork: 'Yes',
    handleBeef: 'Yes',
    eatBeef: 'Yes',
    carePets: 'No',
    washCar: 'Yes',
    gardening: 'No',
    cooking: 'Yes',
    cleaning: 'Yes',
    babyCare: 'Yes',
    elderlyCare: 'No',
    photo: 'https://randomuser.me/api/portraits/women/44.jpg',
    employmentHistory: [
      {
        startDate: '2021-01-10',
        endDate: '2023-12-15',
        country: 'Singapore',
        employer: 'Tan Family',
        duties: 'Housekeeping, cooking, and caring for 2 children.',
      },
      {
        startDate: '2018-05-01',
        endDate: '2020-11-20',
        country: 'Philippines',
        employer: 'Lopez Family',
        duties: 'Cooking, laundry, and cleaning duties.',
      },
    ],
  };

  // Use maid from route or fallback to dummy
  const maidFromRoute = location.state?.maid || {};
  const maid = {
    ...dummyMaid,
    ...maidFromRoute,
  };

  // if (!maid) return <p className="p-6 text-gray-600">No maid data found.</p>;

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState(() => ({
    name: maid.name || '',
    age: maid.age || '',
    expectedSalary: maid.expectedSalary || '',
    height: maid.height || '',
    weight: maid.weight || '',
    nationality: maid.nationality || '',
    religion: maid.religion || '',
    maritalStatus: maid.maritalStatus || '',
    children: maid.children || '',
    education: maid.education || '',
    language: maid.language || '',
    country: maid.country || '',
    type: maid.type || '',
    placeOfBirth: maid.placeOfBirth || '',
    description: maid.description || '',
    offDaysWithCompensation: maid.offDaysWithCompensation || '',
    offDaysPerMonth: maid.offDaysPerMonth || '',
    handlePork: maid.handlePork || '',
    eatPork: maid.eatPork || '',
    handleBeef: maid.handleBeef || '',
    eatBeef: maid.eatBeef || '',
    carePets: maid.carePets || '',
    washCar: maid.washCar || '',
    gardening: maid.gardening || '',
    cooking: maid.cooking || '',
    cleaning: maid.cleaning || '',
    babyCare: maid.babyCare || '',
    elderlyCare: maid.elderlyCare || '',
    photo: maid.photo || null,
    employmentHistory:
      maid.employmentHistory?.length > 0
        ? maid.employmentHistory
        : [
            {
              startDate: '',
              endDate: '',
              country: '',
              employer: '',
              duties: '',
            },
          ],
  }));

  // ------------------ Handlers ------------------
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, photo: file });
      setErrors((prev) => ({ ...prev, photo: '' }));
    }
  };

  const handleEmploymentChange = (index, field, value) => {
    const updated = [...formData.employmentHistory];
    updated[index][field] = value;
    setFormData({ ...formData, employmentHistory: updated });
  };

  const addEmploymentRow = () => {
    setFormData({
      ...formData,
      employmentHistory: [
        ...formData.employmentHistory,
        { startDate: '', endDate: '', country: '', employer: '', duties: '' },
      ],
    });
  };

  const removeEmploymentRow = (index) => {
    const updated = [...formData.employmentHistory];
    updated.splice(index, 1);
    setFormData({ ...formData, employmentHistory: updated });
  };

  // ------------------ Validation ------------------
  const validateForm = () => {
    const newErrors = {};

    if (!formData.photo) newErrors.photo = 'Profile photo is required';

    const requiredProfile = [
      'name',
      'age',
      'expectedSalary',
      'height',
      'weight',
      'nationality',
      'religion',
      'maritalStatus',
      'education',
      'language',
      'country',
      'type',
    ];

    requiredProfile.forEach((field) => {
      const value = formData[field];
      if (
        value === undefined ||
        value === null ||
        (typeof value === 'string' && value.trim() === '') ||
        (typeof value !== 'string' && !value)
      ) {
        newErrors[field] = `${field.replace(/([A-Z])/g, ' $1')} is required`;
      }
    });

    const requiredWillingness = [
      'offDaysWithCompensation',
      'offDaysPerMonth',
      'handlePork',
      'eatPork',
      'handleBeef',
      'eatBeef',
      'carePets',
      'washCar',
      'gardening',
    ];

    requiredWillingness.forEach((field) => {
      const value = formData[field];
      if (value === undefined || value === null || value === '') {
        newErrors[field] = 'Required';
      }
    });

    const requiredSkills = ['cooking', 'cleaning', 'babyCare', 'elderlyCare'];
    requiredSkills.forEach((field) => {
      const value = formData[field];
      if (value === undefined || value === null || value === '') {
        newErrors[field] = 'Required';
      }
    });

    formData.employmentHistory.forEach((job, i) => {
      ['startDate', 'endDate', 'country', 'employer', 'duties'].forEach(
        (field) => {
          const value = job[field];
          if (
            value === undefined ||
            value === null ||
            (typeof value === 'string' && value.trim() === '') ||
            (typeof value !== 'string' && !value)
          ) {
            newErrors[`employment_${i}_${field}`] = 'Required';
          }
        }
      );
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ------------------ Submit ------------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log('✅ Updated Maid Data:', formData);
      navigate('/maids');
    } catch (error) {
      console.error('Error updating maid:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // ------------------ Styles ------------------
  const inputStyle =
    'w-full px-4 py-3 border bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-transparent transition-all duration-200 border-gray-200';

  const getSelectStyle = (value, hasError = false) => `
    w-full px-4 py-3 border ${
      hasError ? 'border-red-500 bg-red-50' : 'border-gray-200'
    } 
    ${!value ? 'text-gray-400' : 'text-gray-900'} 
    bg-white focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-transparent 
    transition-all duration-200 appearance-none
  `;

  console.log('maidFromRoute:', maidFromRoute);
  console.log('maid:', maid);
  console.log('formData:', formData);

  // ------------------ Render ------------------
  return (
    <div className="md:p-6">
      <h1 className="text-2xl font-bold text-brand-blue mb-6">
        Edit Maid: {formData.name}
      </h1>

      <form className="space-y-10">
        {/* PROFILE SECTION */}
        <h2 className="text-lg font-semibold text-brand-red mb-4">Profile</h2>
        <div className="flex flex-col gap-6 p-4 md:p-6 border border-gray-200 bg-white">
          {/* PHOTO UPLOAD */}
          <div className="flex flex-col sm:w-1/3 w-full">
            <div
              className={`w-32 h-32 border ${
                errors.photo ? 'border-red-500 bg-red-50' : 'border-gray-200'
              } bg-gray-50 flex items-center justify-center overflow-hidden`}
            >
              {formData.photo ? (
                typeof formData.photo === 'string' ? (
                  <img
                    src={formData.photo}
                    alt="Profile"
                    className="object-cover w-full h-full"
                  />
                ) : (
                  <img
                    src={URL.createObjectURL(formData.photo)}
                    alt="Preview"
                    className="object-cover w-full h-full"
                  />
                )
              ) : (
                <span className="text-gray-400 text-sm">No Photo</span>
              )}
            </div>

            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className="mt-2 text-sm text-gray-700"
            />
            {errors.photo && (
              <p className="text-sm text-red-500 mt-1">{errors.photo}</p>
            )}
          </div>

          {/* PROFILE FIELDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              'name',
              'age',
              'expectedSalary',
              'height',
              'weight',
              'maritalStatus',
              'children',
              'education',
              'language',
              'country',
              'type',
              'placeOfBirth',
              'nationality',
              'religion',
            ].map((field) => (
              <div key={field}>
                <input
                  name={field}
                  value={formData[field] || ''}
                  onChange={handleChange}
                  placeholder={field.replace(/([A-Z])/g, ' $1')}
                  className={`${inputStyle} ${
                    errors[field] ? 'border-red-500 bg-red-50' : ''
                  }`}
                />
                {errors[field] && (
                  <p className="text-sm text-red-500 mt-1">{errors[field]}</p>
                )}
              </div>
            ))}
          </div>

          {/* DESCRIPTION */}
          <textarea
            name="description"
            value={formData.description || ''}
            onChange={handleChange}
            rows="4"
            placeholder="Description"
            className={`${inputStyle} w-full`}
          />
        </div>

        {/* WILLINGNESS SECTION */}
        <div>
          <h2 className="text-lg font-semibold text-brand-red mb-4">
            Willingness
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-4 md:p-6 border border-gray-200 bg-white">
            {[
              'offDaysWithCompensation',
              'offDaysPerMonth',
              'handlePork',
              'eatPork',
              'handleBeef',
              'eatBeef',
              'carePets',
              'washCar',
              'gardening',
            ].map((field) => (
              <div key={field}>
                {field === 'offDaysPerMonth' ? (
                  <input
                    type="number"
                    name={field}
                    value={formData[field] || ''}
                    onChange={handleChange}
                    placeholder={field.replace(/([A-Z])/g, ' $1')}
                    className={getSelectStyle(
                      formData[field],
                      Boolean(errors[field])
                    )}
                  />
                ) : (
                  <select
                    name={field}
                    value={formData[field] || ''}
                    onChange={handleChange}
                    className={getSelectStyle(
                      formData[field],
                      Boolean(errors[field])
                    )}
                  >
                    <option value="">
                      {field.replace(/([A-Z])/g, ' $1')}?
                    </option>
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                  </select>
                )}
                {errors[field] && (
                  <p className="text-sm text-red-500 mt-1">{errors[field]}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* SKILLS SECTION */}
        <div>
          <h2 className="text-lg font-semibold text-brand-red mb-4">Skills</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-4 md:p-6 border border-gray-200 bg-white">
            {['cooking', 'cleaning', 'babyCare', 'elderlyCare'].map((field) => (
              <div key={field}>
                <select
                  name={field}
                  value={formData[field] || ''}
                  onChange={handleChange}
                  className={getSelectStyle(
                    formData[field],
                    Boolean(errors[field])
                  )}
                >
                  <option value="">{field.replace(/([A-Z])/g, ' $1')}</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
                {errors[field] && (
                  <p className="text-sm text-red-500 mt-1">{errors[field]}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* EMPLOYMENT HISTORY */}
        <div>
          <h2 className="text-lg font-semibold text-brand-red mb-4">
            Employment History
          </h2>
          <div className="p-4 md:p-6 border border-gray-200 bg-white space-y-6">
            {formData.employmentHistory.map((job, i) => (
              <div key={i} className="space-y-4">
                {/* Start & End Dates */}
                <div className="flex flex-col sm:flex-row gap-6">
                  {['startDate', 'endDate'].map((field) => (
                    <div key={field} className="flex-1">
                      <input
                        type="date"
                        name={field}
                        value={job[field] || ''}
                        onChange={(e) =>
                          handleEmploymentChange(i, field, e.target.value)
                        }
                        className={`${inputStyle} ${
                          errors[`employment_${i}_${field}`]
                            ? 'border-red-500 bg-red-50'
                            : ''
                        }`}
                      />
                    </div>
                  ))}
                </div>

                {/* Country & Employer (50% each) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {['country', 'employer'].map((field) => (
                    <div key={field}>
                      <input
                        name={field}
                        value={job[field] || ''}
                        onChange={(e) =>
                          handleEmploymentChange(i, field, e.target.value)
                        }
                        placeholder={field.replace(/([A-Z])/g, ' $1')}
                        className={`${inputStyle} ${
                          errors[`employment_${i}_${field}`]
                            ? 'border-red-500 bg-red-50'
                            : ''
                        }`}
                      />
                    </div>
                  ))}
                </div>

                {/* Duties (100% width) */}
                <div>
                  <input
                    name="duties"
                    value={job.duties || ''}
                    onChange={(e) =>
                      handleEmploymentChange(i, 'duties', e.target.value)
                    }
                    placeholder="Duties"
                    className={`${inputStyle} ${
                      errors[`employment_${i}_duties`]
                        ? 'border-red-500 bg-red-50'
                        : ''
                    }`}
                  />
                </div>
              </div>
            ))}

            {/* Add / Remove Buttons */}
            <div className="flex justify-between items-center mt-4">
              <button
                type="button"
                onClick={addEmploymentRow}
                className="px-4 py-2 bg-gray-100 text-brand-blue font-medium hover:bg-gray-200 transition-colors"
              >
                + Add Employment
              </button>

              {formData.employmentHistory.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    removeEmploymentRow(formData.employmentHistory.length - 1)
                  }
                  className="px-4 py-2 bg-gray-100 text-brand-red font-medium hover:bg-gray-200 transition-colors"
                >
                  Remove Last
                </button>
              )}
            </div>
          </div>
        </div>

        {/* SUBMIT BUTTONS */}
        <div className="flex flex-col sm:flex-row justify-end mt-6 gap-4">
          <Button type="button" color="red" onClick={() => navigate('/maids')}>
            Cancel
          </Button>
          <Button
            type="button"
            color="blue"
            loading={isSubmitting}
            onClick={handleSubmit}
            disabled={isSubmitting}
          >
            Save Changes
          </Button>
        </div>
      </form>
    </div>
  );
}
