import Image from "next/image";
import React from "react";

export default function ProductOverview() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-6">
      <div className="container mx-auto">
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[64px] mb-12 items-center">
          {/* Left Section */}
          <div className="space-y-6">
            <div>
              {/* Header */}
              <div className="mb-8">
                <div className="flex items-center gap-2 text-indigo-600 mb-4">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>
                  <span className="text-[#1D1F2C] text-base font-normal leading-[130%]">
                    Product overview
                  </span>
                </div>
              </div>
              <h1 className="text-4xl sm:text-5xl font-semibold text-[#1D1F2C] mb-6 leading-[130%]">
                What is the Software Quality Assurance Compliance Tool?
              </h1>
              <p className="text-[#4A4C56] text-lg sm:text-xl leading-[160%] mb-8">
                This web-based platform is built to support QA consultants in
                auditing, managing, and guiding software development teams. It
                transforms a set of core SQA variables like requirement clarity,
                test coverage, and defect management into a structured digital
                environment. Post-audit, it even monitors CI pipelines using AI
                to ensure continuous compliance in real-time development
                workflows.
              </p>
              <button className="bg-gradient-to-r from-[#5C4EC9] to-[#A055CD] text-white px-6 py-3 rounded-full font-medium transition-colors duration-200 shadow-lg hover:shadow-xl cursor-pointer hover:opacity-90 ease-in-out">
                Read More
              </button>
            </div>
          </div>

          {/* Right Section - Chart Image */}
          <div className="bg-[#F3F2FA] rounded-2xl pl-6 pt-6 shadow-lg border border-[#F3F2FA]">
            <div className="bg-[#F3F2FA] rounded-lg flex items-center  h-[200px] md:h-[550px] ">
              <Image
                src="/images/right-bar.png"
                alt="Conversion Rate Bar Chart"
                className="max-w-full max-h-full "
                width={792}
                height={550}
              />
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[64px]">
          {/* Left - Pie Chart Image */}
          <div className="bg-[#F3F2FA] rounded-2xl p-6 shadow-lg border border-[#F3F2FA]">
            <div className="h-[200px] md:h-[550px] bg-[#F3F2FA] rounded-lg flex items-center ">
              <Image
                src="/images/left-bar.png"
                alt="Test Contacts Pie Chart"
                className="max-w-full max-h-full "
                width={792}
                height={550}
              />
            </div>
          </div>

          {/* Right - Mission Vision */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 bg-[#5C4EC9] rounded-full"></div>
              <span className="font-medium text-[#1D1F2C] leading-[130%]">
                Mission Vision
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-semibold text-[#1D1F2C] mb-6 leading-[130%]">
              The Platform Aims To
            </h2>

            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="w-2 h-2 bg-[#5C4EC9] rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-[#4A4C56] text-lg sm:text-xl leading-[160%]">
                  Digitize and streamline the QA audit process using a modular
                  compliance framework.
                </p>
              </div>

              <div className="flex gap-3">
                <div className="w-2 h-2 bg-[#5C4EC9] rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-[#4A4C56] text-lg sm:text-xl leading-[160%]">
                  Enable systematic tracking of critical SQA variables such as
                  requirement clarity, test coverage, code quality, and
                  documentation quality.
                </p>
              </div>

              <div className="flex gap-3">
                <div className="w-2 h-2 bg-[#5C4EC9] rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-[#4A4C56] text-lg sm:text-xl leading-[160%]">
                  Provide clear reporting and traceability from requirements to
                  test outcomes.
                </p>
              </div>

              <div className="flex gap-3">
                <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-gray-700 text-lg sm:text-xl">
                  Allow consultants to define assessment criteria and generate
                  real-time compliance dashboards.
                </p>
              </div>

              <div className="flex gap-3">
                <div className="w-2 h-2 bg-[#5C4EC9] rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-[#4A4C56] text-lg sm:text-xl leading-[160%]">
                  Integrate an AI-powered component post-assessment that
                  autonomously monitors client CI pipelines to detect software
                  defects aligned with audit parameters.
                </p>
              </div>

              <div className="flex gap-3">
                <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-gray-700 text-lg sm:text-xl">
                  Deliver a scalable foundation for future enhancements,
                  including mobile access and advanced analytics.
                </p>
              </div>
            </div>

            <button className="bg-gradient-to-r from-[#5C4EC9] to-[#A055CD] text-white px-6 py-3 rounded-full font-medium transition-colors duration-200 shadow-lg hover:shadow-xl mt-8 cursor-pointer hover:opacity-90 ease-in-out">
              Read More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
