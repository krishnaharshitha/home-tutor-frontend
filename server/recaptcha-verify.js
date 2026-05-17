const express = require('express');
const fetch = require('node-fetch'); // or native fetch in newer Node versions
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

const RECAPTCHA_SECRET = process.env.RECAPTCHA_SECRET;
if (!RECAPTCHA_SECRET) {
  console.warn('Warning: RECAPTCHA_SECRET is not set in environment. Server-side verification will fail.');
}

app.post('/api/auth/signup', async (req, res) => {
  try {
    const { recaptchaToken, email, password, fullName, role } = req.body;

    if (!recaptchaToken) {
      return res.status(400).json({ message: 'reCAPTCHA token is missing' });
    }

    if (!RECAPTCHA_SECRET) {
      return res.status(500).json({ message: 'Server misconfiguration: reCAPTCHA secret not set' });
    }

    // Verify token with Google
    const params = new URLSearchParams();
    params.append('secret', RECAPTCHA_SECRET);
    params.append('response', recaptchaToken);

    const verifyRes = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params
    });

    const json = await verifyRes.json();
    if (!json.success) {
      // json may include score (v3) or error-codes if failed
      return res.status(400).json({ message: 'reCAPTCHA verification failed', details: json });
    }

    // Proceed with signup (this is an example stub). Replace with your real user-creation logic.
    // Example response below assumes user created successfully.
    const createdUser = { id: 'example-id', email, fullName, role };

    // Optionally issue a token and return created user info
    return res.status(201).json({ message: 'User created', user: createdUser });
  } catch (err) {
    console.error('Verification error', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`reCAPTCHA verify example running on port ${PORT}`));