import React, { useState } from 'react';
import './SubscribeSection.css';

function SubscribeSection() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  function handleChange(event) {
    setEmail(event.target.value);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedEmail = email.trim();

    if (trimmedEmail === '') {
      setMessage('Please enter your email.');
      setMessageType('error');
      return;
    }

    if (trimmedEmail.indexOf('@') === -1) {
      setMessage('Please enter a valid email.');
      setMessageType('error');
      return;
    }
    setMessage('Thanks! Feel free to browse all my projects above.');
    setMessageType('success');
    setEmail('');
  }

  return (
    <section className="subscribe-section" id="subscribe-section">
      <div className="subscribe-card">
        <h2 className="subscribe-heading">
          Take a look at my projects, and feel free to contact me by leaving your email address.
        </h2>

        <form className="subscribe-form" onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={email}
            onChange={handleChange}
            className="subscribe-input"
          />
          <button type="submit" className="subscribe-btn">
            Submit
          </button>
        </form>

        {message && (
          <p className={messageType === 'success' ? 'subscribe-message success' : 'subscribe-message error'}>
            {message}
          </p>
        )}
      </div>
    </section>
  );
}

export default SubscribeSection;