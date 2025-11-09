import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../ui/Button/Button';

export default function AddMaid() {
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    age: '',
    expectedSalary: '',
    nationality: '',
    placeOfBirth: '',
    religion: '',
    maritalStatus: '',
    children: '',
    education: '',
    language: '',
    height: '',
    weight: '',
    country: '',
    type: '',
    description: '',
    photo: null,
    // Willingness
    offDaysWithCompensation: '',
    offDaysPerMonth: '',
    handlePork: '',
    eatPork: '',
    handleBeef: '',
    eatBeef: '',
    carePets: '',
    washCar: '',
    gardening: '',
    // Skills
    cooking: '',
    cleaning: '',
    babyCare: '',
    elderlyCare: '',
    status: 'Active',
    // Employment
    employmentHistory: [
      { startDate: '', endDate: '', country: '', employer: '', duties: '' },
    ],
  });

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

    // ✅ Photo validation
    if (!formData.photo) {
      newErrors.photo = 'Profile photo is required';
    }

    // ✅ Profile validation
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
      if (!formData[field] || formData[field].trim() === '') {
        newErrors[field] = `${field.replace(/([A-Z])/g, ' $1')} is required`;
      }
    });

    // ✅ Willingness validation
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
      if (!formData[field]) newErrors[field] = 'Required';
    });

    // ✅ Skills validation
    const requiredSkills = ['cooking', 'cleaning', 'babyCare', 'elderlyCare'];
    requiredSkills.forEach((field) => {
      if (!formData[field]) newErrors[field] = 'Required';
    });

    // ✅ Employment validation
    formData.employmentHistory.forEach((job, i) => {
      ['startDate', 'endDate', 'country', 'employer', 'duties'].forEach(
        (field) => {
          if (!job[field] || job[field].trim() === '') {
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
      console.log('✅ New Maid Data:', formData);
      navigate('/maids');
    } catch (error) {
      console.error('Error submitting form:', error);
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

  // ------------------ Render ------------------
  return (
    <div className="md:p-6">
      <h1 className="text-2xl font-bold text-brand-blue mb-6">Add New Maid</h1>

      <form className="space-y-10">
        {/* PROFILE SECTION */}
        <h2 className="text-lg font-semibold text-brand-red mb-4">Profile</h2>
        <div className="flex flex-col gap-6 p-4 md:p-6 border border-gray-200 bg-white">
          {/* PHOTO UPLOAD */}
          <div>
            <div
              className={`w-32 h-32 border ${
                errors.photo ? 'border-red-500 bg-red-50' : 'border-gray-200'
              } bg-gray-50 flex items-center justify-center overflow-hidden`}
            >
              {formData.photo ? (
                <img
                  src={URL.createObjectURL(formData.photo)}
                  alt="Preview"
                  className="object-cover w-full h-full"
                />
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
                  value={formData[field]}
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
            value={formData.description}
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
          <div className="grid grid-cols-2 gap-6 p-4 md:p-6 border border-gray-200 bg-white">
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
                <select
                  name={field}
                  value={formData[field]}
                  onChange={handleChange}
                  className={getSelectStyle(
                    formData[field],
                    Boolean(errors[field])
                  )}
                >
                  <option value="">{field.replace(/([A-Z])/g, ' $1')}?</option>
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

        {/* SKILLS SECTION */}
        <div>
          <h2 className="text-lg font-semibold text-brand-red mb-4">Skills</h2>
          <div className="grid grid-cols-2 gap-6 p-4 md:p-6 border border-gray-200 bg-white">
            {['cooking', 'cleaning', 'babyCare', 'elderlyCare'].map((field) => (
              <div key={field}>
                <select
                  name={field}
                  value={formData[field]}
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
                <div className="flex flex-col sm:flex-row gap-6">
                  {['startDate', 'endDate'].map((field) => (
                    <div key={field} className="flex-1">
                      <input
                        type="date"
                        name={field}
                        value={job[field]}
                        onChange={(e) =>
                          handleEmploymentChange(i, field, e.target.value)
                        }
                        className={`${inputStyle} ${
                          errors[`employment_${i}_${field}`]
                            ? 'border-red-500 bg-red-50'
                            : ''
                        }`}
                      />
                      {errors[`employment_${i}_${field}`] && (
                        <p className="text-sm text-red-500 mt-1">
                          {errors[`employment_${i}_${field}`]}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                <div className="grid sm:grid-cols-3 gap-6">
                  {['country', 'employer', 'duties'].map((field) => (
                    <div key={field}>
                      <input
                        name={field}
                        value={job[field]}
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
                      {errors[`employment_${i}_${field}`] && (
                        <p className="text-sm text-red-500 mt-1">
                          {errors[`employment_${i}_${field}`]}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}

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

        {/* SUBMIT */}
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
            Add Maid
          </Button>
        </div>
      </form>
    </div>
  );
}
