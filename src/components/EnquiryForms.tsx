"use client";
import { useState } from "react";

const WEB3FORMS_KEY = "YOUR_WEB3FORMS_KEY";

export function StudentEnquiryForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const formData = new FormData(e.currentTarget);
    formData.append("access_key", WEB3FORMS_KEY);
    formData.append("subject", "New Student Tutor Request - Bettiah");

    const res = await fetch("https://web3forms.com", { method: "POST", body: formData });
    setStatus(res.ok ? "sent" : "error");
    if (res.ok) e.currentTarget.reset();
  }

  return (
    <div id="find-tutor" className="bg-white rounded-3xl p-7 shadow-lg border border-indigo-100">
      <span className="text-[11px] font-bold uppercase tracking-wider text-[#6355D8]">
        For Parents &amp; Students
      </span>
      <h3 className="font-serif text-2xl font-bold text-[#141D6B] mt-1">
        Request a Home Tutor
      </h3>
      <p className="text-xs text-gray-500 mt-1 mb-5">
        Fill in your requirement for a free 1-to-1 demo class in Bettiah.
      </p>

      {status === "sent" ? (
        <div className="bg-green-50 border border-green-200 text-green-800 rounded-2xl p-5 text-sm">
          <p className="font-bold">✓ Request Sent to Admin!</p>
          <p className="mt-1 text-xs">Our team will call you shortly to schedule your free demo class.</p>
          <button onClick={() => setStatus("idle")} className="mt-3 text-xs font-bold underline">
            Submit another request
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3.5 text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input name="student_name" required placeholder="Student / Parent Name *" className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-[#F8F7FC] focus:outline-none focus:border-[#6355D8]" />
            <input name="phone" required type="tel" placeholder="Mobile / WhatsApp No. *" className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-[#F8F7FC] focus:outline-none focus:border-[#6355D8]" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <select name="class_grade" required className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-[#F8F7FC] focus:outline-none focus:border-[#6355D8]">
              <option value="">Select Class *</option>
              <option>Classes 1 to 5</option>
              <option>Classes 6 to 8</option>
              <option>Class 9 / Class 10</option>
              <option>Class 11 / Class 12</option>
              <option>IIT-JEE / NEET Foundation</option>
            </select>
            <select name="board" className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-[#F8F7FC] focus:outline-none focus:border-[#6355D8]">
              <option value="CBSE">CBSE Board</option>
              <option value="ICSE">ICSE Board</option>
              <option value="Bihar Board">Bihar Board (BSEB)</option>
            </select>
          </div>
          <input name="subjects" required placeholder="Subjects Needed (e.g. Maths, Science, English) *" className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-[#F8F7FC] focus:outline-none focus:border-[#6355D8]" />
          <input name="locality" required placeholder="Locality / Area in Bettiah (e.g. Supriya Road, Station Chowk) *" className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-[#F8F7FC] focus:outline-none focus:border-[#6355D8]" />

          <button disabled={status === "sending"} type="submit" className="w-full bg-[#6355D8] hover:bg-[#4F41C4] text-white font-semibold py-3 rounded-full shadow transition">
            {status === "sending" ? "Sending..." : "Submit Tutor Request"}
          </button>
          {status === "error" && <p className="text-xs text-red-600">Failed to send. Please check your Web3Forms key.</p>}
        </form>
      )}
    </div>
  );
}

export function TutorRegistrationForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const formData = new FormData(e.currentTarget);
    formData.append("access_key", WEB3FORMS_KEY);
    formData.append("subject", "New Tutor Registration Enquiry - Bettiah");

    const res = await fetch("https://web3forms.com", { method: "POST", body: formData });
    setStatus(res.ok ? "sent" : "error");
    if (res.ok) e.currentTarget.reset();
  }

  return (
    <div id="register-tutor" className="bg-white rounded-3xl p-7 shadow-lg border border-indigo-100">
      <span className="text-[11px] font-bold uppercase tracking-wider text-[#6355D8]">
        For Teachers &amp; Educators
      </span>
      <h3 className="font-serif text-2xl font-bold text-[#141D6B] mt-1">
        Register as a Tutor
      </h3>
      <p className="text-xs text-gray-500 mt-1 mb-5">
        Apply to get listed as a verified home tutor in Bettiah.
      </p>

      {status === "sent" ? (
        <div className="bg-green-50 border border-green-200 text-green-800 rounded-2xl p-5 text-sm">
          <p className="font-bold">✓ Application Sent to Admin!</p>
          <p className="mt-1 text-xs">We will review your details and contact you for verification.</p>
          <button onClick={() => setStatus("idle")} className="mt-3 text-xs font-bold underline">
            Submit another application
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3.5 text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input name="tutor_name" required placeholder="Full Name *" className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-[#F8F7FC] focus:outline-none focus:border-[#6355D8]" />
            <input name="phone" required type="tel" placeholder="Mobile / WhatsApp No. *" className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-[#F8F7FC] focus:outline-none focus:border-[#6355D8]" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input name="email" required type="email" placeholder="Email Address *" className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-[#F8F7FC] focus:outline-none focus:border-[#6355D8]" />
            <input name="qualification" required placeholder="Qualification (e.g. B.Sc, M.A, B.Ed) *" className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-[#F8F7FC] focus:outline-none focus:border-[#6355D8]" />
          </div>
          <input name="subjects_taught" required placeholder="Subjects & Classes You Teach (e.g. Class 6–10 Maths/Science) *" className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-[#F8F7FC] focus:outline-none focus:border-[#6355D8]" />
          <input name="preferred_areas" required placeholder="Preferred Areas in Bettiah & Experience (e.g. 3 yrs, Supriya Rd) *" className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-[#F8F7FC] focus:outline-none focus:border-[#6355D8]" />

          <button disabled={status === "sending"} type="submit" className="w-full bg-[#141D6B] hover:bg-[#0E1656] text-white font-semibold py-3 rounded-full shadow transition">
            {status === "sending" ? "Submitting..." : "Submit Tutor Application"}
          </button>
          {status === "error" && <p className="text-xs text-red-600">Failed to send. Please check your Web3Forms key.</p>}
        </form>
      )}
    </div>
  );
}
