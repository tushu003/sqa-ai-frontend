import React from "react";

const features = [
  "Modular Audit Framework",
  "Traceability Matrix Generation",
  "Evaluation Logs",
  "Real-time Dashboards",
  "AI Integration with CI/CD",
  "Feedback Loop Automation",
];

export default function PowerFullFeature() {
  return (
    <section className="bg-gradient-to-br from-indigo-50 via-white to-indigo-50 px-4 sm:px-6 lg:px-8 py-[120px]">
      <div className="container mx-auto text-center">
        {/* Section Badge */}
        <div className="inline-flex items-center gap-2 text-[#1D1F2C] mb-4 px-4 py-1 bg-[#F3F2FA] rounded-full text-sm sm:text-base">
          <span className="w-2 h-2 bg-[#5C4EC9] rounded-full" />
          Feature
        </div>

        {/* Section Heading */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-[#070707] mb-4 leading-tight mt-7">
          Powerful Features, Purpose- <br className="hidden sm:block" />
          Built for QA Consultants
        </h2>

        {/* Section Subtext */}
        <p className="text-[#4A4C56] text-sm sm:text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed sm:leading-[150%]">
          From traceability matrices to AI bots, our platform offers tools that
          simplify and scale your QA compliance process.
        </p>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-lg px-5 py-5 sm:px-6 sm:py-6 shadow-sm hover:shadow-md transition"
            >
              <p className="text-[#1D1F2C] text-lg sm:text-xl lg:text-[22px] font-medium leading-snug">
                {feature}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
