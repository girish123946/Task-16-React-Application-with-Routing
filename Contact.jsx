import { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Registration Successful ✅");
  };

  return (
    <div className="contact-page">
      <form className="contact-form" onSubmit={handleSubmit}>
        <h2>Register / Contact Us 📞</h2>

        <input
          type="text"
          placeholder="Full Name"
          required
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          type="email"
          placeholder="Email Address"
          required
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="text"
          placeholder="Phone Number"
          required
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />

        <textarea
          placeholder="Address"
          required
          onChange={(e) => setForm({ ...form, address: e.target.value })}
        />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Contact;
