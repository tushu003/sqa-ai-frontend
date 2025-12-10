"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Banner() {
  return (
    <section className="w-full py-16 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-[64px] font-semibold text-[#1D1F2C] leading-[130%]">
          Your Digital QA Assistant From <br className="hidden sm:block" />
          <span className="bg-gradient-to-r from-[#5C4EC9] to-[#A055CD] bg-clip-text text-transparent">
            Audit to Automation
          </span>
        </h1>

        {/* Subheading */}
        <p className="mt-4 text-lg text-[#4A4C56] leading-[150%] max-w-2xl mx-auto">
          A web-based consultancy tool that helps QA experts audit, manage, and
          automate software quality assurance across teams.
        </p>

        {/* CTA */}
        <div className="mt-6">
          <Link href="/assessment">
            <Button className="bg-gradient-to-r from-[#5C4EC9] to-[#A055CD] text-white px-6 py-3 text-lg rounded-full shadow-md hover:opacity-90 transition cursor-pointer">
              Get started
            </Button>
          </Link>
        </div>
      </div>

      {/* Dashboard Mockup Image */}
      <div className="relative z-10 mt-12 flex justify-center">
        <div className="rounded-xl  max-w-5xl w-full">
          <Image
            src="/images/dashboard.png"
            alt="SQA AI Dashboard"
            width={1600}
            height={900}
            className=""
            priority
          />
        </div>
      </div>

      {/* Subtle Background Pattern (Optional) */}
      <div className="absolute inset-0 bg-[url('/images/stripes.png')] bg-repeat pointer-events-none" />
    </section>
  );
}
