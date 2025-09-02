async function signUp(req, res) {
  try {
    const { name, email, number, password } = req.body;

    if (!name) {
      return res.status(400).json({
        status: false,
        message: "Please enter name",
      });
    }

    if (!email) {
      return res.status(400).json({
        status: false,
        message: "Please enter email",
      });
    }

    // Email format validation using regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        status: false,
        message: "Please enter a valid email address",
      });
    }

    if (!number) {
      return res.status(400).json({
        status: false,
        message: "Please enter number",
      });
    }

    // Phone number validation (example: 10 digits, can adjust based on country)
    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(number)) {
      return res.status(400).json({
        status: false,
        message: "Please enter a valid 10-digit phone number",
      });
    }

    if (!password) {
      return res.status(400).json({
        status: false,
        message: "Please enter password",
      });
    }

    // You can add password strength validation here if needed

    return res.status(200).json({
      status: true,
      message: "All done",
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: "Server error",
    });
  }
}


module.exports = { signUp };
