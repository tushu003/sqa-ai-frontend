"use client";
import React, { useState } from "react";
import Image from "next/image";
import { toast } from "react-toastify";

const questions = [
  "How do you define and verify your software requirements?",
  "How do you ensure proper test coverage in your projects?",
  "How do you track and manage software defects?",
  "What practices do you follow to maintain code quality?",
  "Do you follow any QA or dev standards (e.g., ISO, CMMI)?",
  "How do you trace requirements through to testing?",
  "What is your process for managing code or requirement changes?",
  "How do you maintain and update your documentation?",
];

export default function AssessmentForm() {
  const [answers, setAnswers] = useState(Array(questions.length).fill(""));
  const [showModal, setShowModal] = useState(false);

  const handleChange = (index: number, value: string) => {
    const updated = [...answers];
    updated[index] = value;
    setAnswers(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    if (!token) {
      toast("Please login to submit assessment");
      return;
    }

    const payload = {
      assessments: questions.map((question, index) => ({
        question,
        answer: answers[index],
      })),
    };

    try {
      const response = await fetch("http://localhost:5000/api/assessments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        // Show success modal
        setShowModal(true);
        // Reset answers array to clear the fields
        setAnswers(Array(questions.length).fill(""));
      } else {
        // Optionally handle error
        // toast(response.message);
      }
    } catch (error) {
      console.log(error);

      toast("Network error. Please try again later.");
    }
  };

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="absolute inset-0 bg-[url('/images/stripes.png')] bg-repeat pointer-events-none z-0 opacity-60" />

      <div className="relative z-10 container mx-auto">
        <div className="text-center mb-16 px-2 sm:px-4">
          <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-[56px] font-semibold text-[#000] leading-tight">
            Candidate Assessment Form
          </h2>
          <p className="text-[#4A4C56] mt-4 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed max-w-2xl mx-auto">
            Please provide answers to the following questions for us to
            adequately assess your suitability
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 bg-white max-w-5xl mx-auto px-2 sm:px-4 md:px-0 z-10"
        >
          {questions.map((question, index) => (
            <div key={index}>
              <label className="block font-medium text-[#1D1F2C] text-sm sm:text-base mb-2">
                Q{index + 1}: {question}
              </label>
              <input
                type="text"
                placeholder="Input your answer"
                value={answers[index]}
                onChange={(e) => handleChange(index, e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm sm:text-base bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#5C4EC9]"
              />
            </div>
          ))}

          <button
            type="submit"
            className="w-full mt-4 py-3 text-sm sm:text-base bg-[#5C4EC9] hover:bg-[#493cb1] text-white font-semibold rounded-md transition-all cursor-pointer"
          >
            Submit Assessment
          </button>
        </form>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center px-4">
          <div className="bg-white rounded-xl p-6 sm:p-10 text-center max-w-lg w-full shadow-xl relative">
            {/* Success Icon */}
            <div className="flex justify-center mb-6">
              <Image
                src="/images/success.png"
                alt="success"
                width={78}
                height={78}
              />
            </div>

            {/* Message */}
            <h3 className="text-xl sm:text-2xl md:text-[32px] font-semibold leading-[150%] text-[#1D1F2C] mb-3">
              Thank You For Submitting Your Assessment!
            </h3>
            <p className="text-sm sm:text-lg  text-[#777980] mb-4 leading-[150%]">
              We will review your answers and get back to you within 14 working
              days if we can provide your company our Precision QA Bot to help
              you improve your quality assurance.
            </p>
            <p className="text-sm sm:text-lg  text-[#777980] mb-4 leading-[150%]">
              If yes, we will provide you an API key to integrate with your
              continuous integration tool.
            </p>

            {/* Done Button */}
            <button
              onClick={() => setShowModal(false)}
              className="bg-[#5C4EC9] hover:bg-[#493cb1] text-white font-semibold px-6 py-2 rounded-md transition-all cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
