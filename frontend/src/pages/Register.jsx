import {
  useState,
} from "react";

import {
  useNavigate,
  Link,
} from "react-router-dom";

import {
  useAuth,
} from "../context/AuthContext";


const Register = () => {
  const {
    register,
  } = useAuth();

  const navigate =
    useNavigate();


  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      password: "",
      role: "intern",
    });

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };


  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        setLoading(true);
        setError("");

        await register(
          formData.name,
          formData.email,
          formData.password,
          formData.role
        );

        navigate("/dashboard");

      } catch (error) {

        setError(
          error.response?.data?.message ||
          "Registration failed"
        );

      } finally {

        setLoading(false);

      }
    };


  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

        <div className="text-center mb-8">

          <h1 className="text-3xl font-bold text-slate-800">
            Create Account
          </h1>

          <p className="text-slate-500 mt-2">
            Join the collaboration workspace
          </p>

        </div>


        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm">
            {error}
          </div>
        )}


        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <div>

            <label className="text-sm font-medium">
              Full Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full mt-2 px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your name"
            />

          </div>


          <div>

            <label className="text-sm font-medium">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full mt-2 px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your email"
            />

          </div>


          <div>

            <label className="text-sm font-medium">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full mt-2 px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter password"
            />

          </div>


          <div>

            <label className="text-sm font-medium">
              Role
            </label>

            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full mt-2 px-4 py-3 border rounded-lg"
            >

              <option value="intern">
                Intern
              </option>

              <option value="admin">
                Admin
              </option>

            </select>

          </div>


          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition"
          >

            {loading
              ? "Creating account..."
              : "Create Account"}

          </button>

        </form>


        <p className="text-center text-sm text-slate-500 mt-6">

          Already have an account?

          <Link
            to="/login"
            className="text-blue-600 font-medium ml-1"
          >
            Login
          </Link>

        </p>

      </div>

    </div>
  );
};


export default Register;