import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

function LoginPage() {

  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });


  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await login(form);

      navigate("/dashboard");

    } catch (err) {
      alert(err.message);
    }
  };


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-8">

        <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Login
        </h2>


        <form 
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter Email"
            className="w-full border border-gray-300 rounded-lg px-4 py-3"
          />


          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Enter Password"
            className="w-full border border-gray-300 rounded-lg px-4 py-3"
          />


          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg"
          >
            Login
          </button>


          <p className="text-center text-gray-600">
            Don't have an account?{" "}
            <Link 
              to="/register"
              className="text-blue-600"
            >
              Register
            </Link>
          </p>

        </form>

      </div>

    </div>
  );
}

export default LoginPage;