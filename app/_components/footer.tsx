"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#493BB8] text-white pt-[50px] md:pt-[120px] pb-[50px] px-4 md:px-8 lg:px-16">
      {/* Top Section */}
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10">
        {/* Brand Description */}
        <div>
          <div className="flex items-center gap-4 mb-4">
            {/* <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#5C4EC9] text-2xl sm:text-4xl text-white font-bold rounded flex items-center justify-center">
              S
            </div>
            <h1 className="text-3xl sm:text-4xl font-semibold leading-tight">
              SQA{" "}
              <span className="bg-gradient-to-r from-[#5C4EC9] to-[#A055CD] bg-clip-text text-transparent">
                AI
              </span>
            </h1> */}
            <Image src="/white-logo.png" width={220} height={220} alt="Logo" />
          </div>
          <p className="text-[#D2D2D5] text-base sm:text-lg leading-relaxed">
            A web-based consultancy tool that helps QA experts audit, manage,
            and automate software quality assurance across teams.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl sm:text-2xl font-semibold mb-3">
            Quick Links
          </h3>
          <ul className="space-y-2 text-base sm:text-lg text-[#D2D2D5]">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/about-product">About Product</Link>
            </li>
            <li>
              <Link href="/assessment">Assessment</Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl sm:text-2xl font-semibold mb-3">Contact</h3>
          <ul className="space-y-2 text-base sm:text-lg text-[#D2D2D5]">
            {/* <li className="flex items-start gap-2">
              <MapPin size={16} />
              <span>
                11961 31st CT N St. <br />
                Petersburg, FL, 33716
              </span>
            </li> */}
            <li className="flex items-center gap-2">
              <Mail size={16} />
              <span>helloyou@gmail.com</span>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-xl sm:text-2xl font-semibold mb-3">
            Get In Touch
          </h3>
          <div className="flex flex-col gap-3 w-full max-w-sm">
            <Input
              type="email"
              placeholder="Enter your email"
              className="bg-[#5C4EC9] placeholder:text-white text-white border-none focus:ring-2 focus:ring-white"
            />
            <Button className="bg-white text-[#5C4EC9] font-semibold hover:bg-gray-100">
              Let’s Go
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom Text */}
      <div className="container mx-auto py-6 border-t border-white/30 flex flex-col sm:flex-row justify-between text-sm text-[#D2D2D5] gap-4 text-center sm:text-left">
        <p>&copy; 2025 SQA AI. All Rights Reserved</p>
        <div className="flex justify-center sm:justify-end gap-4">
          <Link href="#" className="hover:underline">
            Terms & Conditions
          </Link>
          <span>.</span>
          <Link href="#" className="hover:underline">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
