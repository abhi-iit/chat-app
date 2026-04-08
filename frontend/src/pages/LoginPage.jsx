import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import BorderAnimatedContainer from "../components/BorderAnimatedContainer";
import {
  MessageCircleIcon,
  MailIcon,
  LoaderIcon,
  LockIcon,
  EyeIcon,
  EyeOffIcon,
} from "lucide-react";
import { Link } from "react-router";

function LoginPage() {
  const [userData, setUserData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const { login, isLoggingIn } = useAuthStore();

  const handleChange = (field, value) => {
    setUserData((prev) => ({ ...prev, [field]: value }));
  };

  const validate = () => {
    const newErrors = {};

    if (!/\S+@\S+\.\S+/.test(userData.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!userData.password.trim()) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // frontend validation (UX)
    if (validate()) {
      login(userData); // backend handles actual validation + toast
    }
  };

  return (
    <div className="w-full flex items-center justify-center p-4 bg-slate-900">
      <div className="relative w-full max-w-6xl md:h-[780px] h-[640px]">
        <BorderAnimatedContainer>
          <div className="flex flex-col md:flex-row w-full h-full">

            {/* LEFT - FORM */}
            <div className="md:w-1/2 flex items-center justify-center p-8 md:border-r border-slate-600/30">
              <div className="w-full max-w-md">

                {/* HEADER */}
                <div className="text-center mb-8">
                  <MessageCircleIcon className="w-12 h-12 mx-auto text-slate-400 mb-3" />
                  <h2 className="text-2xl font-semibold text-slate-200">
                    Welcome back
                  </h2>
                  <p className="text-slate-400 text-sm">
                    Sign in to continue your conversations
                  </p>
                </div>

                {/* FORM */}
                <form onSubmit={handleSubmit} className="space-y-5">

                  {/* EMAIL */}
                  <div>
                    <label className="auth-input-label">Email</label>
                    <div className="relative">
                      <MailIcon className="auth-input-icon" />
                      <input
                        type="email"
                        className="input"
                        value={userData.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        placeholder="example@mail.com"
                      />
                    </div>
                    {errors.email && (
                      <p className="text-red-400 text-sm mt-1">{errors.email}</p>
                    )}
                  </div>

                  {/* PASSWORD */}
                  <div>
                    <label className="auth-input-label">Password</label>
                    <div className="relative">
                      <LockIcon className="auth-input-icon" />
                      <input
                        type={showPassword ? "text" : "password"}
                        className="input pr-10"
                        value={userData.password}
                        onChange={(e) => handleChange("password", e.target.value)}
                        placeholder="Enter your password"
                      />

                      {/* TOGGLE */}
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                      >
                        {showPassword ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
                      </button>
                    </div>

                    {errors.password && (
                      <p className="text-red-400 text-sm mt-1">{errors.password}</p>
                    )}
                  </div>

                  {/* BUTTON */}
                  <button
                    type="submit"
                    disabled={isLoggingIn}
                    className="auth-btn flex items-center justify-center"
                  >
                    {isLoggingIn ? (
                      <LoaderIcon className="w-5 h-5 animate-spin" />
                    ) : (
                      "Sign In"
                    )}
                  </button>
                </form>

                {/* FOOTER */}
                <p className="mt-6 text-center text-sm text-slate-400">
                  New here?{" "}
                  <Link to="/signup" className="auth-link">
                    Create an account
                  </Link>
                </p>
              </div>
            </div>

            {/* RIGHT - IMAGE */}
            <div className="hidden md:flex md:w-1/2 items-center justify-center p-6 bg-gradient-to-bl from-slate-800/20 to-transparent">
              <div className="text-center">
                <img
                  src="/login.png"
                  alt="login visual"
                  className="w-full max-w-sm mx-auto object-contain"
                />

                <h3 className="mt-6 text-lg font-medium text-cyan-400">
                  Chat without limits
                </h3>

                <div className="mt-4 flex justify-center gap-3">
                  <span className="auth-badge">Realtime</span>
                  <span className="auth-badge">Secure</span>
                  <span className="auth-badge">Fast</span>
                </div>
              </div>
            </div>

          </div>
        </BorderAnimatedContainer>
      </div>
    </div>
  );
}

export default LoginPage;