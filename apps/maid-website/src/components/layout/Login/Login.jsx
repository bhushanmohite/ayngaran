import React, { useState } from 'react';
import Subtitle from '../../ui/Subtitle/Subtitle';
import Title from '../../ui/Title/Title';
import Button from '../../ui/Button/Button';

function LogIn({ className = '' }) {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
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

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!showForgotPassword && !formData.password.trim()) {
      newErrors.password = 'Password is required';
    } else if (!showForgotPassword && formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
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

      if (showForgotPassword) {
        console.log('Password reset requested for:', formData.email);
        alert('Password reset link has been sent to your email!');
        setShowForgotPassword(false);
      } else {
        console.log('Login submitted:', {
          email: formData.email,
          rememberMe: formData.rememberMe,
        });
        alert('Login successful!');
      }

      setFormData({
        email: '',
        password: '',
        rememberMe: false,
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
                {showForgotPassword
                  ? 'Reset Your Password'
                  : 'Log In To Access Full Profiles Of Our Verified Maids'}
              </Title>
            </div>

            <p className="text-gray-600 text-lg leading-relaxed max-w-md">
              {showForgotPassword
                ? 'Enter your email address and we will send you a link to reset your password.'
                : 'We value your time and trust, so we’ve made it simple for you to find the perfect match based on your needs and preferences.'}
            </p>
          </div>

          {/* Right side - Form */}
          <div className="bg-white shadow-lg">
            {/* Form Header */}
            <div className="h-2 bg-brand-red w-full"></div>
            <div className="p-8 lg:p-10">
              <div className="mb-8">
                <h3 className="text-2xl lg:text-3xl font-bold text-brand-blue mb-2">
                  {showForgotPassword ? 'Reset Password' : 'Login Now!'}
                </h3>
              </div>

              {/* Form Fields */}
              <div className="space-y-6">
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

                {/* Password Field - Only show if not in forgot password mode */}
                {!showForgotPassword && (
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
                )}

                {/* Remember Me & Forgot Password */}
                {!showForgotPassword && (
                  <div className="flex items-center justify-between">
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        name="rememberMe"
                        checked={formData.rememberMe}
                        onChange={handleChange}
                        className="w-4 h-4 text-brand-red border-gray-300 focus:ring-brand-red cursor-pointer"
                      />
                      <span className="ml-2 text-sm text-gray-700">
                        Remember me
                      </span>
                    </label>

                    <button
                      type="button"
                      onClick={() => setShowForgotPassword(true)}
                      className="text-sm text-brand-red hover:text-red-700 font-semibold hover:underline cursor-pointer"
                    >
                      Forget Password?
                    </button>
                  </div>
                )}

                {/* Submit Button */}
                <div className="pt-4">
                  <Button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    isLoading={isSubmitting}
                    variant="solid"
                  >
                    {showForgotPassword ? 'Send Reset Link' : 'Login'}
                  </Button>
                </div>

                {/* Login Link */}
                <div>
                  <p className="text-gray-600">
                    Not registered yet?{' '}
                    <a
                      href="/signup"
                      className="text-brand-red hover:text-red-700 font-semibold hover:underline cursor-pointer"
                    >
                      Sign Up
                    </a>
                  </p>
                </div>

                {/* Back to Login Link */}
                {showForgotPassword && (
                  <div>
                    <button
                      type="button"
                      onClick={() => {
                        setShowForgotPassword(false);
                        setErrors({});
                        setFormData({
                          email: '',
                          password: '',
                          rememberMe: false,
                        });
                      }}
                      className="text-sm text-gray-600 hover:text-gray-800 hover:underline"
                    >
                      Back to Login
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LogIn;
