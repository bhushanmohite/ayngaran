import React, { useState } from 'react';
import Subtitle from '../../ui/Subtitle/Subtitle';
import Title from '../../ui/Title/Title';
import Button from '../../ui/Button/Button';
import PatternBg from '../../../assets/images/white-pattern-bg.svg';

function EnquirySection({ variant = 'default', className = '' }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone is required';
    } else if (!/^\d{8,15}$/.test(formData.phone.replace(/\s+/g, ''))) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      console.log('Form submitted:', formData);

      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: '',
      });

      setTimeout(() => setIsSubmitted(false), 5000);
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Define variant styles
  const variants = {
    default: {
      section: 'py-16 lg:py-18 bg-brand-blue',
      showPattern: true,
      contentText: 'text-white',
      contentOpacity: 'text-white/80',
      subtitle: 'text-white',
      title: 'text-white',
      formAccent: 'bg-brand-red',
    },
    light: {
      section: 'py-16 lg:py-18 bg-gray-50',
      showPattern: false,
      contentText: 'text-gray-900',
      contentOpacity: 'text-gray-600',
      subtitle: 'text-brand-red',
      title: 'text-brand-blue',
      formAccent: 'bg-brand-red',
    },
    dark: {
      section: 'py-16 lg:py-18 bg-gray-900',
      showPattern: false,
      contentText: 'text-white',
      contentOpacity: 'text-gray-300',
      subtitle: 'text-red-400',
      title: 'text-white',
      formAccent: 'bg-red-500',
    },
    green: {
      section: 'py-16 lg:py-18 bg-green-600',
      showPattern: true,
      contentText: 'text-white',
      contentOpacity: 'text-white/80',
      subtitle: 'text-white',
      title: 'text-white',
      formAccent: 'bg-green-500',
    },
  };

  const currentVariant = variants[variant] || variants.default;

  return (
    <section
      className={`${currentVariant.section} ${className}`}
      style={
        currentVariant.showPattern
          ? {
              backgroundImage: `url(${PatternBg})`,
            }
          : {}
      }
    >
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - Content */}
          <div className={`${currentVariant.contentText} space-y-6`}>
            <div className="space-y-4">
              <Subtitle className={currentVariant.subtitle}>
                GET STARTED WITH US
              </Subtitle>
              <Title className={currentVariant.title}>
                Feel Free To Enquire About <br />
                Any Questions You Got
              </Title>
            </div>

            <p
              className={`${currentVariant.contentOpacity} text-lg leading-relaxed max-w-md`}
            >
              Our team is here to assist with any inquiries you have. We're
              ready to provide quick and helpful responses to make your
              experience seamless.
            </p>
          </div>

          {/* Right side - Form */}
          <div className="bg-white shadow-lg">
            {/* Form Header */}
            <div className={`h-2 ${currentVariant.formAccent} w-full`}></div>
            <div className="p-8 lg:p-10">
              <div className="mb-8">
                <h3 className="text-2xl lg:text-3xl font-bold text-brand-blue mb-2">
                  Get Free Assessment Today!
                </h3>
              </div>

              {/* Success Message */}
              {isSubmitted && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-green-800 font-medium">
                    Thank you for your enquiry! We'll get back to you soon.
                  </p>
                </div>
              )}

              {/* Form Fields */}
              <div className="space-y-6">
                {/* Name Field */}
                <div>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-4 border bg-gray-50 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200 ${
                      errors.name
                        ? 'border-brand-red bg-red-50'
                        : 'border-gray-200'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-2 text-sm text-brand-red">{errors.name}</p>
                  )}
                </div>

                {/* Email and Phone Row */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-4 border bg-gray-50 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200 ${
                        errors.email
                          ? 'border-brand-red bg-red-50'
                          : 'border-gray-200'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-2 text-sm text-brand-red">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Your Phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full px-4 py-4 border bg-gray-50 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200 ${
                        errors.phone
                          ? 'border-brand-red bg-red-50'
                          : 'border-gray-200'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-2 text-sm text-brand-red">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                {/* Message Field */}
                <div>
                  <textarea
                    name="message"
                    placeholder="Write Message.."
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full px-4 py-4 border bg-gray-50 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200 resize-none ${
                      errors.message
                        ? 'border-brand-red bg-red-50'
                        : 'border-gray-200'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-2 text-sm text-brand-red">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <Button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    isLoading={isSubmitting}
                    variant="solid"
                  >
                    Send Message
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default EnquirySection;
