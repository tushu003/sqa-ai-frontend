import React from "react";

export default function SearchIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      className={className}
    >
      <path
        d="M28.334 28.3335L35.0007 35.0002"
        stroke="white"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M31.6667 18.3333C31.6667 10.9695 25.6972 5 18.3333 5C10.9695 5 5 10.9695 5 18.3333C5 25.6972 10.9695 31.6667 18.3333 31.6667C25.6972 31.6667 31.6667 25.6972 31.6667 18.3333Z"
        stroke="white"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
}
