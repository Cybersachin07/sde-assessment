"use client";

import { submitRSVP } from "@/actions/submitRSVP";
import { useState } from "react";

export default function RSVPForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  return (
    <form
      action={async (formData) => {
        try {
          await submitRSVP(formData);
          setStatus("success");
        } catch (err) {
          console.error(err);
          setStatus("error");
        }
      }}
      className="flex gap-4"
    >
      <input
        type="email"
        name="email"
        required
        placeholder="Enter your work email to confirm your attendance"
        className="flex-1 px-4 py-3 rounded bg-white"
      />

      <button
        type="submit"
        className="px-6 py-3 bg-[#F5AB40] text-white font-semibold rounded"
      >
        RSVP Now
      </button>

      {status === "success" && (
        <p className="text-green-500 mt-2">✅ RSVP submitted</p>
      )}

      {status === "error" && (
        <p className="text-red-500 mt-2">❌ Submission failed</p>
      )}
    </form>
  );
}
