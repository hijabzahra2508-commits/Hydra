import { useState } from "react";

function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);

    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  const inputClass =
    "w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3.5 text-sm text-white outline-none transition-all duration-300 placeholder:text-gray-500 hover:border-white/30 focus:border-[#C0B7E8] focus:bg-white/[0.07] focus:ring-2 focus:ring-[#8176AF]/20";

  return (
    <section className="relative overflow-hidden bg-[#211B2B] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-[#8176AF]/15 blur-[100px]" />

      <div className="pointer-events-none absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-[#C0B7E8]/10 blur-[120px]" />

      {/* Main Container */}
      <div className="relative mx-auto grid max-w-6xl overflow-hidden rounded-3xl border border-white/10 bg-[#2B2436]/80 shadow-2xl lg:grid-cols-[0.85fr_1.15fr]">

        {/* Left Information Panel */}
        <div className="relative flex flex-col justify-between border-b border-white/10 p-7 sm:p-10 lg:border-b-0 lg:border-r lg:p-12">

          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C0B7E8]/20 bg-[#8176AF]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C0B7E8]">
              <span className="h-2 w-2 rounded-full bg-[#C0B7E8]" />
              Contact Us
            </span>

            <h1 className="mt-7 text-4xl font-bold leading-tight text-white sm:text-5xl">
              Let's Build
              <span className="mt-1 block bg-gradient-to-r from-[#8176AF] to-[#C0B7E8] bg-clip-text text-transparent">
                Something Amazing.
              </span>
            </h1>

            <p className="mt-5 max-w-md text-sm leading-7 text-gray-400 sm:text-base">
              Have an idea for your next VR experience? Tell us about your
              project, and let's create something extraordinary together.
            </p>
          </div>

          {/* Contact Details */}
          <div className="mt-10 space-y-5 lg:mt-16">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-[#C0B7E8]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <rect x="3" y="5" width="18" height="14" rx="3" />
                  <path d="m4 7 8 6 8-6" />
                </svg>
              </div>

              <div>
                <p className="text-sm font-semibold text-white">Email Us</p>
                <p className="mt-1 text-sm text-gray-400">
                  Tell us about your project
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-[#C0B7E8]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M7 3h3l2 5-2.5 1.5a14 14 0 0 0 5 5L16 12l5 2v3c0 2-2 4-4 4C9 20 4 15 3 7c0-2 2-4 4-4Z" />
                </svg>
              </div>

              <div>
                <p className="text-sm font-semibold text-white">
                  Let's Connect
                </p>
                <p className="mt-1 text-sm text-gray-400">
                  Share your contact details
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-white/10 pt-5">
            <p className="text-xs leading-6 text-gray-500">
              YOUR VISION. OUR CREATIVITY. AN EXTRAORDINARY EXPERIENCE.
            </p>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="p-6 sm:p-10 lg:p-12">

          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C0B7E8]">
              Get In Touch
            </p>

            <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
              Join Hydra
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-400">
              Fill out the form below and tell us what you have in mind.
            </p>
          </div>

          {submitted && (
            <div
              role="status"
              className="mb-6 rounded-xl border border-green-400/20 bg-green-400/10 px-4 py-3 text-sm text-green-300"
            >
              Thank you! Your form has been submitted successfully.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* First Name and Last Name */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="firstName"
                  className="mb-2 block text-sm font-medium text-gray-200"
                >
                  First Name <span className="text-[#C0B7E8]">*</span>
                </label>

                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  placeholder="Enter first name"
                  autoComplete="given-name"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="lastName"
                  className="mb-2 block text-sm font-medium text-gray-200"
                >
                  Last Name <span className="text-[#C0B7E8]">*</span>
                </label>

                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  placeholder="Enter last name"
                  autoComplete="family-name"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </div>
            </div>

            {/* Email and Phone */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-gray-200"
                >
                  Email Address <span className="text-[#C0B7E8]">*</span>
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-sm font-medium text-gray-200"
                >
                  Phone Number
                </label>

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="Enter phone number"
                  autoComplete="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>

            {/* Subject */}
            <div>
              <label
                htmlFor="subject"
                className="mb-2 block text-sm font-medium text-gray-200"
              >
                Subject <span className="text-[#C0B7E8]">*</span>
              </label>

              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="What is your project about?"
                value={formData.subject}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium text-gray-200"
              >
                Your Message <span className="text-[#C0B7E8]">*</span>
              </label>

              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Tell us about your ideas and requirements..."
                value={formData.message}
                onChange={handleChange}
                required
                className={`${inputClass} resize-y rounded-xl`}
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#8176AF] to-[#C0B7E8] px-6 py-4 text-sm font-bold text-[#211B2B] shadow-lg shadow-[#8176AF]/15 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#8176AF]/25 active:translate-y-0"
            >
              Send Message

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>

            <p className="text-center text-xs leading-5 text-gray-500">
              By submitting this form, you agree to be contacted about your
              inquiry.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

export default ContactForm;
