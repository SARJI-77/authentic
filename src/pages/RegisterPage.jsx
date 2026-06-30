import {useState} from "react";

import {useNavigate} from "react-router-dom";

import { useAuth } from "../contexts/AuthContext";

function RegisterPage() {
  const { register } =
    useAuth();

  const navigate =
    useNavigate();

  const [form, setForm] =
    useState({
      username: "",
      email: "",
      password: "",
      fullName: "",
    });

  const handleSubmit =
    async (e) => {
      e.preventDefault();

      try {
        await register(form);

        navigate("/login");
      } catch (err) {
        alert(err.message);
      }
    };

  return (
    <form
      onSubmit={
        handleSubmit
      }
      className="max-w-md mx-auto p-6"
    >
      <input
        placeholder="Username"
        className="border p-2 w-full mb-3"
        onChange={(e) =>
          setForm({
            ...form,
            username:
              e.target.value,
          })
        }
      />

      <input
        placeholder="Full Name"
        className="border p-2 w-full mb-3"
        onChange={(e) =>
          setForm({
            ...form,
            fullName:
              e.target.value,
          })
        }
      />

      <input
        placeholder="Email"
        className="border p-2 w-full mb-3"
        onChange={(e) =>
          setForm({
            ...form,
            email:
              e.target.value,
          })
        }
      />

      <input
        type="password"
        placeholder="Password"
        className="border p-2 w-full mb-3"
        onChange={(e) =>
          setForm({
            ...form,
            password:
              e.target.value,
          })
        }
      />

      <button className="bg-green-500 text-white p-2 w-full">
        Register
      </button>
    </form>
  );
}

export default RegisterPage;




