import React, { useState } from 'react';
import Subtitle from '../../ui/Subtitle/Subtitle';
import Title from '../../ui/Title/Title';
import Button from '../../ui/Button/Button';

function SignUp({ className = '' }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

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

    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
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
      console.log('Signup submitted:', {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
      });

      alert('Account created successfully!');

      setFormData({
        name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
      });
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className={`py-16 lg:py-18 bg-white ${className}`}>
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - Content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <Subtitle className="text-brand-red">
                Get Started with Us
              </Subtitle>
              <Title className="text-brand-blue">
                Sign Up To Access Full Profiles Of Our Verified Maids
              </Title>
            </div>

            <p className="text-gray-600 text-lg leading-relaxed max-w-md">
              Join us today and start your journey. Fill in your details to
              create your account and get access to all our services.
            </p>
          </div>

          {/* Right side - Form */}
          <div className="bg-white shadow-lg">
            {/* Form Header */}
            <div className="h-2 bg-brand-red w-full"></div>
            <div className="p-8 lg:p-10">
              <div className="mb-8">
                <h3 className="text-2xl lg:text-3xl font-bold text-brand-blue mb-2">
                  Sign Up Now!
                </h3>
              </div>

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

                {/* Email Field */}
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

                {/* Phone Field */}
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

                {/* Password Field */}
                <div>
                  <input
                    type="password"
                    name="password"
                    placeholder="Your Password"
                    value={formData.password}
                    onChange={handleChange}
                    className={`w-full px-4 py-4 border bg-gray-50 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200 ${
                      errors.password
                        ? 'border-brand-red bg-red-50'
                        : 'border-gray-200'
                    }`}
                  />
                  {errors.password && (
                    <p className="mt-2 text-sm text-brand-red">
                      {errors.password}
                    </p>
                  )}
                </div>

                {/* Confirm Password Field */}
                <div>
                  <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Re-enter Password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={`w-full px-4 py-4 border bg-gray-50 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200 ${
                      errors.confirmPassword
                        ? 'border-brand-red bg-red-50'
                        : 'border-gray-200'
                    }`}
                  />
                  {errors.confirmPassword && (
                    <p className="mt-2 text-sm text-brand-red">
                      {errors.confirmPassword}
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
                    className="cursor-pointer"
                  >
                    Sign Up
                  </Button>
                </div>

                {/* Login Link */}
                <div>
                  <p className="text-gray-600">
                    Already have an account?{' '}
                    <a
                      href="/login"
                      className="text-brand-red hover:text-red-700 font-semibold hover:underline cursor-pointer"
                    >
                      Log In
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SignUp;
