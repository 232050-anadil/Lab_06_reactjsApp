import React, { useState } from "react";

function UserForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [submittedData, setSubmittedData] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    // store submitted values
    setSubmittedData({
      name: name,
      email: email,
    });

    // clear input fields after submission
    setName("");
    setEmail("");
  };

  return (
    <section className="card section-card">
      <div className="section-header">
        <h2>User Form App</h2>
        <p className="section-subtitle">Enter your details and see the confirmation instantly.</p>
      </div>

      <form className="form-card" onSubmit={handleSubmit}>
        <label>
          Name
          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="text-input"
          />
        </label>

        <label>
          Email
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="text-input"
          />
        </label>

        <button type="submit" className="primary-btn form-submit-btn">
          Submit
        </button>
      </form>

      {submittedData && (
        <div className="submitted-card">
          <h3>Submitted Data</h3>
          <p>
            <strong>Name:</strong> {submittedData.name}
          </p>
          <p>
            <strong>Email:</strong> {submittedData.email}
          </p>
        </div>
      )}
    </section>
  );
}

export default UserForm;