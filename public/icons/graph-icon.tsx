import React from "react";

export default function GraphIcon({ className }: { className?: string }) {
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
        d="M5 6.66663V23.3333C5 28.0473 5 30.4043 6.46447 31.8688C7.92893 33.3333 10.2859 33.3333 15 33.3333H35"
        stroke="white"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M10 23.3333L15.4167 17.9166C16.4901 16.8431 17.0268 16.3065 17.6545 16.1294C18.0985 16.0042 18.5682 16.0042 19.0122 16.1294C19.6398 16.3065 20.1765 16.8431 21.25 17.9166C22.3235 18.9901 22.8602 19.5268 23.4878 19.7038C23.9318 19.8291 24.4015 19.8291 24.8455 19.7038C25.4732 19.5268 26.0098 18.9901 27.0833 17.9166L33.3333 11.6666"
        stroke="white"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
}
