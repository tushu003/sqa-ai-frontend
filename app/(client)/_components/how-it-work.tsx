"use client";

const steps = [
  {
    step: "01",
    title: "Setup Assessment Criteria",
    description:
      "Define a set of predefined compliance variables such as requirement clarity, defect density, test coverage, and documentation quality to guide structured audits.",
  },
  {
    step: "02",
    title: "Run Structured Audits",
    description:
      "Use the management interface to evaluate software artifacts, log findings, and ensure alignment with standards like ISO 9001 or CMMI.",
  },
  {
    step: "03",
    title: "Generate Reports",
    description:
      "Create traceability matrices and real-time compliance dashboards that provide clear visibility from requirements to test outcomes.",
  },
  {
    step: "04",
    title: "AI-Based Monitoring in CI Pipelines",
    description:
      "After the audit phase, deploy our AI-powered bot into the client’s CI environment to detect defects in real-time using the audit rules.",
  },
];

export default function HowItWork() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          {/* Section Badge */}
          <div className="items-center gap-2 text-[#5C4EC9] mb-8 bg-[#F3F2FA] px-6 py-2 rounded-full inline-flex">
            <div className="w-2 h-2 bg-[#5C4EC9] rounded-full"></div>
            <span className="text-[#1D1F2C] text-base font-normal leading-[130%]">
              How it works
            </span>
          </div>

          {/* Section Title */}
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#1D1F2C] mb-4 leading-[130%]">
            How the Platform Works from <br />{" "}
            <span className="text-[#5C4EC9]">Start to Scale</span>
          </h2>

          {/* Section Description */}
          <p className="text-[#4A4C56] text-lg sm:text-xl  mx-auto mb-4 leading-[160%]">
            Define standards, audit systematically, generate reports, and deploy
            AI to continuously detect issues in CI pipelines.
          </p>
        </div>

        {/* Steps */}
        <div className="flex flex-col gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="p-6  bg-gradient-to-br from-indigo-50 via-white to-indigo-50 rounded-xl border border-gray-200 shadow-md hover:shadow-lg transition-all md:py-[88px]"
            >
              <h3 className="text-[28px] font-semibold text-[#5C4EC9] mb-4">
                Step: {step.step}
              </h3>
              <h4 className="text-lg font-semibold text-[#1D1F2C] mb-4">
                {step.title}
              </h4>
              <p className="text-[#4A4C56] text-lg leading-[150%]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
