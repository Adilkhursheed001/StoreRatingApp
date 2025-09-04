
import React, { useState } from "react";
import axios from "axios";
import storeIcon from "../../assets/logo.png";

const SignupForm = ({ role }) => {
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const validate = () => {
    const newErrors = {};
    if (formData.name.length < 12 || formData.name.length > 60)
      newErrors.name = "Name must be between 20 and 60 characters.";
    if (formData.address.length > 400)
      newErrors.address = "Address cannot exceed 400 characters.";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email))
      newErrors.email = "Invalid email address.";
    const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*()_+=[\]{};':"\\|,.<>/?]).{8,16}$/;
    if (!passwordRegex.test(formData.password))
      newErrors.password =
        "Password must be 8-16 characters, include at least one uppercase letter and one special character.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMsg("");
    setErrorMsg("");

    if (!validate()) return;

    try {
      const payload = { ...formData, role };
      const response = await axios.post("http://localhost:5000/auth/signup", payload);
      if (response.status === 201 || response.status === 200) {
        setSuccessMsg("Signup successful! You can now log in.");
        setFormData({ name: "", address: "", email: "", password: "" });
      }
    } catch (error) {
      setErrorMsg(error.response?.data?.message || "Signup failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex">
      
      <div className="w-1/2 bg-blue-100 flex items-center justify-center">
        <img src={storeIcon} alt="Store Rating App" className="w-2/3 h-2/3 object-contain" />
      </div>

      
      <div className="w-1/2 flex items-center justify-center">
        <div className="w-full max-w-md p-6 bg-white shadow-md rounded-md">
          <h2 className="text-2xl font-bold mb-4 text-center">
            {role === "USER" ? "User Signup" : "Store Owner Signup"}
          </h2>

          {successMsg && <p className="text-green-600 mb-2">{successMsg}</p>}
          {errorMsg && <p className="text-red-600 mb-2">{errorMsg}</p>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block font-semibold mb-1">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border border-gray-300 p-2 rounded-md"
                placeholder="Enter your full name"
              />
              {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
            </div>

            <div>
              <label className="block font-semibold mb-1">Address</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="w-full border border-gray-300 p-2 rounded-md"
                placeholder="Enter your address"
              />
              {errors.address && <p className="text-red-500 text-sm">{errors.address}</p>}
            </div>

            <div>
              <label className="block font-semibold mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-gray-300 p-2 rounded-md"
                placeholder="Enter your email"
              />
              {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
            </div>

            <div>
              <label className="block font-semibold mb-1">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full border border-gray-300 p-2 rounded-md"
                placeholder="Enter a strong password"
              />
              {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
            </div>

            <button
              type="submit"
              className="w-full bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600 transition"
            >
              Sign Up
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignupForm;
