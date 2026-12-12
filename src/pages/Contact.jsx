import { useState } from "react";

function Contact() {
    const initialFormData = {
        fullName: "",
        email: "",
        subject: "",
        message: "",
    };

    const [formData, setFormData] = useState(initialFormData);
    const [status, setStatus] = useState("");
    const [isSubmitted, setIsSubmitted] = useState(false);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));

        setStatus("");
        setIsSubmitted(false);
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();

        setStatus(
            "Your message has been captured. Message sending will be enabled when the backend is connected."
        );

        setIsSubmitted(true);
        setFormData(initialFormData);
    };

    return (
        <section className="contact-section">
            <div className="container">
                <div className="row align-items-center g-5">

                    {/* LEFT SIDE */}
                    <div className="col-lg-5">
                        <h1>Let's talk.</h1>

                        <p>
                            Have a question, an idea, or need a hand?
                            We're always open to hearing from you.
                        </p>

                        {/* BUSINESS CARD */}
                        <div className="contact-card">
                            <div className="contact-card-top">
                                <h2>MEKI.</h2>
                                <span>COMMUNITY. CONNECTION. GROWTH.</span>
                            </div>

                            <div className="contact-card-details">
                                <p>📞 +254 790 970 923</p>
                                <p>✉ mekithinji@gmail.com</p>
                                <p>📍 Kenya</p>
                            </div>

                            <div className="contact-card-socials">
                                <a
                                    href="https://www.instagram.com/meki.4yu/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Instagram"
                                >
                                    IG
                                </a>

                                <a
                                    href="https://www.facebook.com/share/1FHBeTzh8b/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Facebook"
                                >
                                    FB
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT SIDE */}
                    <div className="col-lg-7">
                        <form onSubmit={handleSubmit} className="contact-form">

                            {/* FULL NAME */}
                            <div className="mb-3">
                                <label htmlFor="fullName" className="form-label">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    id="fullName"
                                    name="fullName"
                                    placeholder="Your name"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {/* EMAIL */}
                            <div className="mb-3">
                                <label htmlFor="email" className="form-label">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    className="form-control"
                                    id="email"
                                    name="email"
                                    placeholder="you@example.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {/* SUBJECT */}
                            <div className="mb-3">
                                <label htmlFor="subject" className="form-label">
                                    Subject
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    id="subject"
                                    name="subject"
                                    placeholder="What's this about?"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {/* MESSAGE */}
                            <div className="mb-3">
                                <label htmlFor="message" className="form-label">
                                    Message
                                </label>

                                <textarea
                                    className="form-control"
                                    id="message"
                                    name="message"
                                    rows="5"
                                    placeholder="Write your message..."
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {/* SUBMIT */}
                            <button type="submit" className="btn btn-primary">
                                Send Message →
                            </button>

                            {/* STATUS MESSAGE */}
                            {status && (
                                <p
                                    className={`mt-3 ${isSubmitted ? "text-success" : ""}`}
                                    role="status"
                                    aria-live="polite"
                                >
                                    {status}
                                </p>
                            )}

                        </form>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default Contact;