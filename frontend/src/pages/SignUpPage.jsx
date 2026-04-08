import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import BorderAnimatedContainer from "../components/BorderAnimatedContainer";
import {
  MessageCircleIcon,
  LockIcon,
  MailIcon,
  UserIcon,
  LoaderIcon,
  EyeIcon,
  EyeOffIcon,
} from "lucide-react";
import { Link } from "react-router";

function SignUpPage() {
  const [userData, setUserData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const { signup, isSigningUp } = useAuthStore();

  const handleChange = (field, value) => {
    setUserData((prev) => ({ ...prev, [field]: value }));
  };

  const validate = () => {
    const newErrors = {};

    if (!userData.fullName.trim()) {
      newErrors.fullName = "Name is required";
    }

    if (!/\S+@\S+\.\S+/.test(userData.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (userData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      signup(userData);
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
                    Create your account
                  </h2>
                  <p className="text-slate-400 text-sm">
                    Join and start chatting instantly
                  </p>
                </div>

                {/* FORM */}
                <form onSubmit={handleSubmit} className="space-y-5">

                  {/* NAME */}
                  <div>
                    <label className="auth-input-label">Full Name</label>
                    <div className="relative">
                      <UserIcon className="auth-input-icon" />
                      <input
                        type="text"
                        className="input"
                        value={userData.fullName}
                        onChange={(e) => handleChange("fullName", e.target.value)}
                        placeholder="Enter your name"
                      />
                    </div>
                    {errors.fullName && (
                      <p className="text-red-400 text-sm mt-1">{errors.fullName}</p>
                    )}
                  </div>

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
                        placeholder="Create a password"
                      />

                      {/* TOGGLE ICON */}
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                      >
                        {showPassword ? <EyeIcon size={18} /> : <EyeOffIcon size={18} />}
                      </button>
                    </div>

                    {errors.password && (
                      <p className="text-red-400 text-sm mt-1">{errors.password}</p>
                    )}
                  </div>

                  {/* BUTTON */}
                  <button
                    type="submit"
                    disabled={isSigningUp}
                    className="auth-btn flex items-center justify-center"
                  >
                    {isSigningUp ? (
                      <LoaderIcon className="w-5 h-5 animate-spin" />
                    ) : (
                      "Sign Up"
                    )}
                  </button>
                </form>

                {/* FOOTER */}
                <p className="mt-6 text-center text-sm text-slate-400">
                  Already registered?{" "}
                  <Link to="/login" className="auth-link">
                    Sign in
                  </Link>
                </p>
              </div>
            </div>

            {/* RIGHT - IMAGE */}
            <div className="hidden md:flex md:w-1/2 items-center justify-center p-6 bg-gradient-to-bl from-slate-800/20 to-transparent">
              <div className="text-center">
                <img
                  src="/signup.png"
                  alt="signup visual"
                  className="w-full max-w-sm mx-auto object-contain"
                />

                <h3 className="mt-6 text-lg font-medium text-cyan-400">
                  Connect. Chat. Collaborate.
                </h3>

                <div className="mt-4 flex justify-center gap-3">
                  <span className="auth-badge">Fast</span>
                  <span className="auth-badge">Secure</span>
                  <span className="auth-badge">Realtime</span>
                </div>
              </div>
            </div>

          </div>
        </BorderAnimatedContainer>
      </div>
    </div>
  );
}

export default SignUpPage;