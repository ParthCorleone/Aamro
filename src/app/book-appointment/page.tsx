"use client";
import DatePicker from "react-datepicker";
import Link from "next/link";
import "react-datepicker/dist/react-datepicker.css";
import { useState, type ChangeEvent, type FormEvent } from "react";

interface FormDataState {
    name: string;
    email: string;
    date: string;
}

type FormStatus = "idle" | "submitting" | "success" | "error";

export default function BookAppointment() {
    const [date, setDate] = useState<Date | null>(null);
    const today = new Date();
    const [formData, setFormData] = useState<FormDataState>({
        name: "",
        email: "",
        date: "",
    });
    const [status, setStatus] = useState<FormStatus>("idle");
    const [message, setMessage] = useState<string>("");

    const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
        const { name, value } = e.target;
        setFormData((prevData) => ({ ...prevData, [name]: value }));
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
        e.preventDefault();
        setStatus("submitting");
        setMessage("");

        try {
            const res = await fetch("/api/mailer", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                setStatus("success");
                setMessage("Appointment request sent successfully! Check your email.");
                setFormData({ name: "", email: "", date: "" });
            } else {
                const errorData = await res.json();
                setStatus("error");
                setMessage(
                    errorData.message || "Failed to send appointment request."
                );
            }
        } catch (error) {
            setStatus("error");
            setMessage("An error occurred. Please try again.");
        }
    };

    return (
        <main className="flex min-h-screen flex-col bg-gray-50">
            {/* Header */}
            <header className="flex flex-wrap justify-between items-center px-4 sm:px-8 py-4 sm:py-6 shadow bg-white">
                <h1 className="text-xl sm:text-2xl font-bold text-black">Aamro</h1>
                <nav className="flex flex-wrap gap-2 sm:gap-4 mt-2 sm:mt-0">
                    <Link
                        href="/"
                        className="px-3 sm:px-4 py-2 rounded bg-white border text-black text-sm sm:text-base"
                    >
                        Services
                    </Link>
                    <Link
                        href="/book-appointment"
                        className="px-3 sm:px-4 py-2 rounded bg-black border text-white text-sm sm:text-base"
                    >
                        Book Appointment
                    </Link>
                </nav>
            </header>

            {/* Form Section */}
            <section className="flex flex-1 flex-col items-center justify-center p-4 ">
                <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-black text-center">
                    Book Your Appointment
                </h1>
                <form
                    onSubmit={handleSubmit}
                    className="w-full max-w-md bg-white p-6 sm:p-8 rounded-2xl shadow"
                >
                    <label htmlFor="name-input" className="block mb-2 text-black font-medium">Name</label>
                    <input
                        id="name-input"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full mb-4 p-2 border rounded text-black border-black focus:ring-2 focus:ring-black outline-none"
                    />

                    <label htmlFor="email-input" className="block mb-2 font-medium text-black">Email</label>
                    <input
                        id="email-input"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full mb-4 p-2 border rounded text-black border-black focus:ring-2 focus:ring-black outline-none"
                    />

                    <label id="date-input" className="block mb-2 text-black font-medium">
                        Preferred Date
                    </label>
                    <div className="w-full mb-6">
                        <DatePicker
                            id="date-input"
                            selected={date}
                            onChange={(newDate: Date | null) => {
                                // This is the crucial part that was missing
                                setDate(newDate);
                                setFormData((prevData) => ({
                                    ...prevData,
                                    date: newDate ? newDate.toISOString() : "",
                                }));
                            }}
                            minDate={today}
                            placeholderText="Select Date"
                            className="w-full mb-4 p-2 border rounded text-black border-black focus:ring-2 focus:ring-black outline-none"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={status === "submitting"}
                        className="w-full bg-black text-white py-2 rounded hover:bg-gray-800 transition text-sm sm:text-base"
                    >
                        {status === "submitting" ? "Submitting..." : "Book Appointment"}
                    </button>

                    {message && (
                        <p
                            className={`mt-4 text-center text-sm sm:text-base ${status === "success" ? "text-green-600" : "text-red-600"
                                }`}
                        >
                            {message}
                        </p>
                    )}
                </form>
            </section>
        </main>
    );
}
