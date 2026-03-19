import React, { useState } from "react";
import { useLogin } from "../api/auth";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Eye, EyeOff } from "lucide-react";
import { MyToast } from "../components/MyToast";

const Login = () => {
  const [flipped, setFlipped] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();
  const loginMutation = useLogin();

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: Yup.object({
      email: Yup.string().email("Invalid email address").required("Required"),
      password: Yup.string().required("Required"),
    }),
    onSubmit: async (values) => {
      try {
        const data = await loginMutation.mutateAsync(values);
        setToast({
          message: "Login successful!",
          type: "success",
          onClose: () => {
            // Redirect based on role
            if (data.user.role === 1) {
              navigate("/authority");
            } else if (data.user.role === 2) {
              navigate("/admin");
            } else {
              navigate("/profile");
            }
          },
        });
      } catch (error) {
        setToast({
          message: error.response?.data?.detail || "Login failed!",
          type: "error",
          onClose: () => setToast(null),
        });
      }
    },
  });

  return (
    <>
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-tr from-indigo-500 via-violet-500 to-pink-500 p-5">
        <div className="perspective relative min-h-[680px] w-[420px]">
          <div
            className={`transform-style-preserve-3d relative min-h-[680px] w-full transition-transform duration-700 ${flipped ? "rotate-y-180" : ""
              }`}
          >
                <form onSubmit={formik.handleSubmit}>
                  <div className="absolute mt-20 flex min-h-[600px] w-full flex-col justify-start rounded-2xl border border-white/30 bg-white/90 p-8 shadow-2xl backdrop-blur-xl">
                    <div className="mb-6 text-center">
                      <h1 className="bg-gradient-to-r from-indigo-500 to-violet-500 bg-clip-text text-3xl font-bold text-transparent">
                        Welcome Back
                      </h1>
                      <p className="text-sm text-slate-500">
                        Sign in to your account
                      </p>
                    </div>

                    <div className="mb-3">
                      <label className="mb-1 block text-sm font-medium text-slate-700">
                        Email Address
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.email}
                        placeholder="admin@citisevak.in"
                        className={`w-full rounded-xl border ${formik.touched.email && formik.errors.email ? 'border-red-500' : 'border-slate-300'} px-4 py-3 transition outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200`}
                      />
                      {formik.touched.email && formik.errors.email ? (
                        <div className="text-xs text-red-500 mt-1">{formik.errors.email}</div>
                      ) : null}
                    </div>

                    <div className="relative mb-4">
                      <label className="mb-1 block text-sm font-medium text-slate-700">
                        Password
                      </label>
                      <input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.password}
                        placeholder="Enter your password"
                        className={`w-full rounded-xl border ${formik.touched.password && formik.errors.password ? 'border-red-500' : 'border-slate-300'} px-4 py-3 transition outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200`}
                      />
                      {formik.touched.password && formik.errors.password ? (
                        <div className="text-xs text-red-500 mt-1">{formik.errors.password}</div>
                      ) : null}
                      <button
                        type="button"
                        className="absolute top-10 right-3 text-slate-400 hover:text-indigo-500"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                      </button>
                    </div>

                <div className="mb-4 flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2 text-slate-600">
                    <input
                      type="checkbox"
                      className="h-4 w-4 accent-indigo-500"
                    />
                    Remember me
                  </label>
                  <a href="#" className="text-indigo-500 hover:underline">
                    Forgot password?
                  </a>
                </div>

                    <button 
                      type="submit"
                      disabled={loginMutation.isPending}
                      className="w-full rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 py-3 font-semibold text-white transition hover:shadow-lg disabled:opacity-50"
                    >
                      {loginMutation.isPending ? "Signing In..." : "Sign In"}
                    </button>


                <div className="mt-4 text-center">
                  <p className="text-sm text-slate-600">
                    Don’t have an account?{" "}
                    <span
                      className="cursor-pointer font-semibold text-indigo-500 hover:underline"
                      onClick={() => setFlipped(false)}
                    >
                      <a href="/signup">Create one</a>
                    </span>
                  </p>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
      {toast && <MyToast {...toast} />}
    </>
  );
};

export default Login;
