import { useState } from "react";
export function ContactForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  return (
    <form
      className="contact-form"
      onSubmit={(e) => {
        e.preventDefault();
        window.location.href =
          "mailto:mayurace007@gmail.com?subject=" +
          encodeURIComponent("MAYURVERSE enquiry from " + name) +
          "&body=" +
          encodeURIComponent(message + "\n\nFrom: " + name);
      }}
    >
      <h3>Start a conversation</h3>
      <label>
        Your name
        <input
          required
          maxLength={100}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>
      <label>
        Message
        <textarea
          required
          maxLength={3000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </label>
      <button type="submit">Open email draft</button>
      <p>Review and send your message in your email app.</p>
    </form>
  );
}
