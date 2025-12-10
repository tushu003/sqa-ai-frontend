import MessageIcon from "@/public/icons/message-icon";
import React from "react";

export default function ContactUs() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Left Side - Contact Info */}
        <div className="space-y-6">
          <h2 className="text-xl sm:text-3xl md:text-5xl font-semibold text-[#161721] leading-[130%]">
            Contact Us
          </h2>
          <p className="text-[#4A4C56] text-base sm:text-lg max-w-md leading-[160%]">
            Have questions or want to learn more about our services? We’d love
            to hear from you.
          </p>

          <div className="flex items-center gap-3 text-lg text-[#4A4C56] leading-[150%]">
            <MessageIcon className="w-6 h-6" />
            <span>helloyou@gmail.com</span>
          </div>

          {/* <div className="flex items-center gap-3 text-lg text-[#4A4C56] leading-[150%]">
            <LocationIcon className="w-6 h-6" />
            <span>
              11961 31st CT N St. <br />
              Petersburg, FL, 33716
            </span>
          </div> */}
        </div>

        {/* Right Side - Contact Form */}
        <div className="bg-[#F3F2FA] rounded-xl p-6 sm:p-10 shadow-sm w-full">
          <h3 className="text-2xl md:text-[40px] font-semibold text-[#1D1F2C] mb-6 leading-[50%]">
            Message
          </h3>
          <form className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First name"
                className="border border-gray-300 rounded-md px-4 py-2 w-full text-sm"
              />
              <input
                type="text"
                placeholder="Last name"
                className="border border-gray-300 rounded-md px-4 py-2 w-full text-sm"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="email"
                placeholder="Email"
                className="border border-gray-300 rounded-md px-4 py-2 w-full text-sm"
              />
              <input
                type="tel"
                placeholder="Phone"
                className="border border-gray-300 rounded-md px-4 py-2 w-full text-sm"
              />
            </div>
            <textarea
              rows={5}
              placeholder="Send us a message"
              className="border border-gray-300 rounded-md px-4 py-2 w-full text-sm"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-[#5C4EC9] text-white md:text-xl leading-[145%] py-3 rounded-lg hover:bg-[#4e3ec0] transition-all"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
