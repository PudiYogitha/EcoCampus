import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Eye, EyeOff, Leaf, LockKeyhole, Mail, UserRound } from "lucide-react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import Brand from "../components/Brand.jsx";

export default function AuthPage({ mode }) {
  const isRegister = mode === "register";
  const { user, signIn } = useApp();
  const navigate = useNavigate();
  const [values, setValues] = useState({ name: "", role: "", email: "", password: "", confirmPassword: "" });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  if (user) return <Navigate to="/dashboard" replace />;

  const update = (event) => {
    setValues({ ...values, [event.target.name]: event.target.value });
    setErrors({ ...errors, [event.target.name]: "" });
    setMessage("");
  };

  const validate = () => {
    const next = {};
    if (isRegister && values.name.trim().length < 2) next.name = "Please enter your name.";
    if (isRegister && !["Student", "Faculty", "Admin"].includes(values.role)) next.role = "Choose your campus role.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = "Enter a valid email address.";
    if (values.password.length < 8) next.password = "Use at least 8 characters.";
    if (isRegister && values.confirmPassword !== values.password) next.confirmPassword = "Passwords don't match.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 450));
    try {
      signIn(values.email.trim(), isRegister ? values.name.trim() : undefined, isRegister ? values.role : undefined);
      navigate("/dashboard");
    } catch {
      setMessage("We couldn't save your demo session on this device. Check your browser storage and try again.");
      setLoading(false);
    }
  };

  const demo = async () => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 350));
    try {
      signIn("student@echocampus.edu", "Alex Morgan");
      navigate("/dashboard");
    } catch {
      setMessage("We couldn't start the demo on this device. Check your browser storage and try again.");
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <section className="auth-aside">
        <div className="auth-aside-top"><Brand light /><Link className="back-home" to="/"><ArrowLeft size={15} /> Back to home</Link></div>
        <div className="auth-aside-content"><span className="eyebrow eyebrow-light">A CAMPUS THAT CARES</span><h1>{isRegister ? "Let's grow\nsomething good." : "Welcome back\nto the good."}</h1><p>Small actions can make a world of difference. Thanks for being part of yours.</p><div className="auth-aside-art"><div className="auth-art-sun" /><div className="auth-art-ground" /><div className="auth-art-stem stem-a"><i /><b /><span /></div><div className="auth-art-stem stem-b"><i /><b /><span /></div><div className="auth-art-flower"><span /><span /><span /><span /><i /></div><div className="auth-art-leaf"><Leaf size={54} /></div></div></div>
        <div className="auth-aside-foot"><span>Grow good things, together.</span><span>01 — 03</span></div>
      </section>
      <main className="auth-main">
        <div className="auth-mobile-brand"><Brand /></div>
        <div className="auth-card">
          <span className="eyebrow">{isRegister ? "YOUR NEXT CHAPTER" : "YOUR CAMPUS IS GLAD YOU'RE HERE"}</span>
          <h2>{isRegister ? "Join the community" : "Sign in to your space"}</h2>
          <p className="auth-subtitle">{isRegister ? "Create your account and help make campus a little greener." : "Pick up where you left off and see what's growing."}</p>
          {message && <div className="form-message error-message">{message}</div>}
          <form onSubmit={submit} noValidate>
            {isRegister && <label className="field-label">Your name<div className={`input-wrap ${errors.name ? "input-error" : ""}`}><UserRound size={17} /><input name="name" autoComplete="name" placeholder="e.g. Alex Morgan" value={values.name} onChange={update} />{errors.name && <span className="field-error">{errors.name}</span>}</div></label>}
            {isRegister && <label className="field-label">Campus role <span className="required">*</span><select className={`text-input role-select ${errors.role ? "input-error" : ""}`} name="role" value={values.role} onChange={update}><option value="">Select your role</option><option value="Student">Student</option><option value="Faculty">Faculty</option><option value="Admin">Admin</option></select>{errors.role && <span className="field-error">{errors.role}</span>}</label>}
            <label className="field-label">Email address<div className={`input-wrap ${errors.email ? "input-error" : ""}`}><Mail size={17} /><input name="email" type="email" autoComplete="email" placeholder="you@campus.edu" value={values.email} onChange={update} />{errors.email && <span className="field-error">{errors.email}</span>}</div></label>
            <label className="field-label">Password<div className={`input-wrap ${errors.password ? "input-error" : ""}`}><LockKeyhole size={17} /><input name="password" type={showPassword ? "text" : "password"} autoComplete={isRegister ? "new-password" : "current-password"} placeholder="At least 8 characters" value={values.password} onChange={update} /><button className="reveal-password" type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button>{errors.password && <span className="field-error">{errors.password}</span>}</div></label>
            {isRegister && <label className="field-label">Confirm password<div className={`input-wrap ${errors.confirmPassword ? "input-error" : ""}`}><Check size={17} /><input name="confirmPassword" type="password" autoComplete="new-password" placeholder="Type your password again" value={values.confirmPassword} onChange={update} />{errors.confirmPassword && <span className="field-error">{errors.confirmPassword}</span>}</div></label>}
            <button type="submit" className="button button-dark auth-submit" disabled={loading}>{loading ? <span className="spinner" /> : <>{isRegister ? "Create my account" : "Sign in"} <ArrowRight size={17} /></>}</button>
          </form>
          {!isRegister && <button className="demo-link" type="button" onClick={demo} disabled={loading}>Just looking around? <span>Explore the demo <ArrowRight size={14} /></span></button>}
          <p className="auth-switch">{isRegister ? "Already part of the community?" : "New to Echo Campus?"} <Link to={isRegister ? "/login" : "/register"}>{isRegister ? "Sign in" : "Create an account"}</Link></p>
          <p className="auth-demo-note">Demo mode · Your account stays on this device.</p>
        </div>
        <div className="auth-footer"><Brand compact /><span>Care for your campus, one good thing at a time.</span></div>
      </main>
    </div>
  );
}
