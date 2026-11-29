import React from "react";

export function HeartIcon({ className = "" }) {
  return (
    <svg className={`heart-icon ${className}`} viewBox="-12 -2 24 22" aria-hidden="true">
      <path d="M0 6C-3-1-12 0-10 7c1 4 6 8 10 11 4-3 9-7 10-11 2-7-7-8-10-1z" fill="currentColor" />
    </svg>
  );
}

export function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon">
      <path
        d="M6.6 3.5 9 6.2c.5.6.5 1.4 0 2L7.8 9.6a13 13 0 0 0 6.6 6.6l1.4-1.2c.6-.5 1.4-.5 2 0l2.7 2.4c.6.6.6 1.5 0 2.1l-1.3 1.3c-1 1-2.6 1.3-3.9.7A20 20 0 0 1 2.5 8.6c-.6-1.3-.3-2.9.7-3.9l1.3-1.3c.6-.5 1.5-.5 2.1.1z"
        fill="currentColor"
      />
    </svg>
  );
}

export function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon">
      <path
        d="M12 2.5a7 7 0 0 0-7 7c0 5.1 6 11.3 6.3 11.6.4.4 1 .4 1.4 0 .3-.3 6.3-6.5 6.3-11.6a7 7 0 0 0-7-7zm0 9.7a2.7 2.7 0 1 1 0-5.4 2.7 2.7 0 0 1 0 5.4z"
        fill="currentColor"
      />
    </svg>
  );
}

export function CameraIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon">
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" />
    </svg>
  );
}
