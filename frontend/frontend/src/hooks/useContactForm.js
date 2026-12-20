import { useState } from "react";
import axios from "axios";

const api = axios.create({
  baseURL: "https://portfolio0-l0gv.onrender.com/api",
  timeout: 30000,
  headers: { "Content-Type": "application/json" },
});

const SEND_OTP_URL = "/otp/send";
const VERIFY_OTP_URL = "/otp/verify";
const CONTACT_FORM_URL = "/contact";

const EMPTY_FORM = { name: "", email: "", message: "" };

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const describeError = (error, fallback) => {
  if (error.code === "ECONNABORTED") {
    return "The server is taking too long to respond. Please try again.";
  }
  if (error.response) return error.response.data?.message || fallback;
  if (error.request) return "Can't reach the server. Please try again.";
  return "Something went wrong. Please try again.";
};

/* Same flow and endpoints as before: send OTP, verify OTP, send the message. */
export function useContactForm() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [otp, setOtpValue] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [busy, setBusy] = useState(""); // "", "send", "verify" or "submit"
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  const clearMessages = () => {
    setStatus("");
    setError("");
  };

  const resetOtp = () => {
    setOtpValue("");
    setOtpSent(false);
    setOtpVerified(false);
  };

  const email = form.email.trim().toLowerCase();

  const change = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    clearMessages();
    // A new email address needs a new verification.
    if (name === "email") resetOtp();
  };

  const setOtp = (value) => {
    setOtpValue(value.replace(/\D/g, "").slice(0, 6));
    clearMessages();
  };

  const run = async (name, request, onSuccess, okText, failText) => {
    try {
      setBusy(name);
      const response = await request();
      onSuccess();
      setStatus(response.data?.message || okText);
    } catch (err) {
      console.error(`${name} failed:`, err);
      setError(describeError(err, failText));
    } finally {
      setBusy("");
    }
  };

  const sendOtp = () => {
    clearMessages();
    if (!isValidEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setOtpVerified(false);
    setOtpValue("");
    run(
      "send",
      () => api.post(SEND_OTP_URL, { email }),
      () => setOtpSent(true),
      "OTP sent. Please check your email.",
      "Couldn't send the OTP. Please try again."
    );
  };

  const verifyOtp = () => {
    clearMessages();
    if (!/^\d{6}$/.test(otp)) {
      setError("The OTP must be exactly 6 digits.");
      return;
    }
    run(
      "verify",
      () => api.post(VERIFY_OTP_URL, { email, otp }),
      () => setOtpVerified(true),
      "Email verified.",
      "That OTP is invalid or has expired."
    );
  };

  const submit = (e) => {
    e.preventDefault();
    clearMessages();

    const name = form.name.trim();
    const message = form.message.trim();

    if (!name || !email || !message) return setError("Please fill in every field.");
    if (name.length < 3) return setError("Your name must be at least 3 characters.");
    if (!isValidEmail(email)) return setError("Please enter a valid email address.");
    if (message.length < 10) return setError("Your message must be at least 10 characters.");
    if (!otpVerified) return setError("Please verify your email with the OTP first.");

    run(
      "submit",
      () => api.post(CONTACT_FORM_URL, { name, email, message }),
      () => {
        setForm(EMPTY_FORM);
        resetOtp();
      },
      "Message sent. Thank you!",
      "Couldn't send the message. Please try again."
    );
  };

  return {
    form, otp, otpSent, otpVerified, busy, status, error,
    change, setOtp, sendOtp, verifyOtp, submit,
  };
}
