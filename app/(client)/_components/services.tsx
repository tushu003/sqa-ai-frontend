"use client";

import { Badge } from "@/components/ui/badge";
import DocumentIcon from "@/public/icons/document-icon";
import GraphIcon from "@/public/icons/graph-icon";
import ReportingIcon from "@/public/icons/reporting-icon";
import SearchIcon from "@/public/icons/search-icon";

const services = [
  {
    title: "Structured QA Audits",
    description:
      "Digitize and manage audits with predefined compliance variables.",
    icon: <DocumentIcon className="w-8 h-8" />,
  },
  {
    title: "Artifact Evaluation",
    description: "Review and assess documentation, code, and testing assets.",
    icon: <SearchIcon className="w-8 h-8" />,
  },
  {
    title: "Continuous Monitoring",
    description:
      "Post-audit AI bot integration in CI pipelines for real-time defect detection.",
    icon: <GraphIcon className="w-8 h-8" />,
  },
  {
    title: "Compliance Reporting",
    description:
      "Create traceability matrices and dashboards aligned with QA standards like ISO 9001 or CMMI.",
    icon: <ReportingIcon className="w-8 h-8" />,
  },
];

export default function Services() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="container mx-auto text-center">
        {/* Section Badge */}
        <Badge
          variant="outline"
          className="mx-auto mb-4 px-4 py-1 text-[#1D1F2C] border-[#F8F8F8] rounded-full bg-[#F8F8F8]"
        >
          <span className="text-[#5C4EC9]">●</span> Service
        </Badge>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#1D1F2C] mb-4">
          What We Help You Do
        </h2>

        {/* Subheading */}
        <p className="text-[#4A4C56] text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-12">
          We’re always looking for motivated and reliable drivers who want to be
          part of something great. At SQA AI, you’ll find more than just a job —
          you’ll find a place where you’re valued and supported.
        </p>

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-all text-left bg-white"
            >
              <div className="bg-[#5C4EC9] text-white w-14 h-14 flex items-center justify-center rounded-full mb-4">
                {service.icon}
              </div>
              <h3 className="text-lg sm:text-xl font-semibold leading-snug text-[#1D1F2C] mb-2">
                {service.title}
              </h3>
              <p className="text-[#4A4C56] text-sm sm:text-base leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
