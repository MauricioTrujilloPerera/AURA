import { useState, useEffect } from "react";
import FooterBottom from "../components/Footer";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  sendEmailVerification,
  signOut,
} from "firebase/auth";
import { auth } from "/firebase-config";

export default function LoginRegister({ onBack }) {
  const [isLogin, setIsLogin] = useState(true);
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");

  // ===== Login State =====
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // ===== Register State =====
  const [registerUsername, setRegisterUsername] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [registerConfirmedPassword, setRegisterConfirmedPassword] =
    useState("");
  const [registerPhoneNum, setRegisterPhoneNum] = useState("");
  const [registerCountry, setRegisterCountry] = useState("");

  // ===== Authentication Logic =====
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  // login ---------------------------------------------
  const handleLogIn = async (e) => {
    e.preventDefault();
    try {
      const user = await signInWithEmailAndPassword(
        auth,
        loginEmail,
        loginPassword
      );
      console.log(user);
      // Redirect to webapp homepage after successful login
      window.location.href = "/webapp/homepage";
    } catch (error) {
      console.log("Login Error: " + error.message);
    }
  };

  // register ---------------------------------------------
  const handleSignUp = async (e) => {
    e.preventDefault();
    try {
      const userCred = await createUserWithEmailAndPassword(
        auth,
        registerEmail,
        registerPassword
      );

      // Show popup success message
      setPopupMessage("Please confirm your email to finish account creation");
      setShowPopup(true);

      // Send verification email to the created user
      await sendEmailVerification(userCred.user, {
        url: `${window.location.origin}/webapp/homepage`,
        handleCodeInApp: true,
      });

      // Poll for verification and redirect when confirmed
      const intervalId = setInterval(async () => {
        try {
          await userCred.user.reload();
          if (userCred.user.emailVerified) {
            clearInterval(intervalId);
            window.location.href = "/webapp/homepage";
          }
        } catch (_) {
          // ignore transient reload errors
        }
      }, 3000);

      console.log(userCred);
    } catch (error) {
      console.log("Registration Error: " + error.message);
    }
  };

  // sign/log out ---------------------------------------------
  const logout = async (e) => {
    e.preventDefault();
    try {
      await signOut(auth);
      location.reload(); // refresh the page
    } catch (error) {
      console.log("Logout Error: " + error.message);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      
      <div
        className="fixed inset-0 -z-10 transition-all duration-300 ease-out"
        style={{
          background: `linear-gradient(180deg, 
            hsl(${320 + scrollY * 0.05}, 60%, ${Math.max(
            20,
            80 - scrollY * 0.02
          )}%) 0%, 
            hsl(${310 + scrollY * 0.08}, 55%, ${Math.max(
            15,
            60 - scrollY * 0.025
          )}%) 25%,
            hsl(${300 + scrollY * 0.1}, 50%, ${Math.max(
            10,
            40 - scrollY * 0.03
          )}%) 50%,
            hsl(${290 + scrollY * 0.12}, 45%, ${Math.max(
            8,
            25 - scrollY * 0.035
          )}%) 75%,
            hsl(0, 0%, 0%) 100%
          )`,
        }}
      />

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6">
        <div className="absolute top-6 left-6">
          <button
            type="button"
            onClick={onBack}
            className="px-6 py-3 rounded-xl border border-white/20 bg-white/5 backdrop-blur-sm text-white font-lemon font-medium text-lg transition-all duration-300 ease-out hover:bg-white hover:text-black hover:border-white/40 hover:scale-105"
          >
            ← Back
          </button>
        </div>

        {/* Login/Register Forms */}
        <div className="w-full max-w-md">
          {isLogin ? (
            // ======== LOGIN FORM ========
            <form
              onSubmit={handleLogIn}
              className="rounded-3xl border border-white/20 bg-white/5 backdrop-blur-sm p-8 flex flex-col gap-4"
            >
              <h1 className="text-3xl font-lemon text-white mb-6 text-center">
                Welcome Back
              </h1>

              <input
                type="email"
                value={loginEmail}
                placeholder="Email"
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-white/20 bg-white/5 backdrop-blur-sm text-white placeholder-white/60 font-lemon focus:outline-none focus:border-white/40 transition-all duration-300"
              />

              <input
                type="password"
                value={loginPassword}
                placeholder="Password"
                onChange={(e) => setLoginPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-white/20 bg-white/5 backdrop-blur-sm text-white placeholder-white/60 font-lemon focus:outline-none focus:border-white/40 transition-all duration-300"
              />

              <button
                type="submit"
                className="w-full py-4 rounded-2xl border border-white/20 bg-white/5 backdrop-blur-sm text-white font-lemon font-semibold text-xl transition-all duration-300 ease-out hover:bg-white hover:text-black hover:border-white/40 hover:scale-105"
              >
                Sign In
              </button>

              <p
                className="text-center text-white/70 mt-4 cursor-pointer"
                onClick={() => setIsLogin(false)}
              >
                Don't have an account? Sign Up
              </p>
            </form>
          ) : (
            // ======== REGISTER FORM ========
            <form
              onSubmit={handleSignUp}
              className="rounded-3xl border border-white/20 bg-white/5 backdrop-blur-sm p-8 flex flex-col gap-4"
            >
              <h1 className="text-3xl font-lemon text-white mb-6 text-center">
                Create Account
              </h1>

              <input
                type="text"
                value={registerUsername}
                placeholder="Username"
                onChange={(e) => setRegisterUsername(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-white/20 bg-white/5 backdrop-blur-sm text-white placeholder-white/60 font-lemon focus:outline-none focus:border-white/40 transition-all duration-300"
              />

              <input
                type="email"
                value={registerEmail}
                placeholder="Email"
                onChange={(e) => setRegisterEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-white/20 bg-white/5 backdrop-blur-sm text-white placeholder-white/60 font-lemon focus:outline-none focus:border-white/40 transition-all duration-300"
                required
              />

              <input
                type="password"
                value={registerPassword}
                placeholder="Password"
                onChange={(e) => setRegisterPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-white/20 bg-white/5 backdrop-blur-sm text-white placeholder-white/60 font-lemon focus:outline-none focus:border-white/40 transition-all duration-300"
                required
              />

              <input
                type="password"
                value={registerConfirmedPassword}
                placeholder="Confirm Password"
                onChange={(e) => setRegisterConfirmedPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-white/20 bg-white/5 backdrop-blur-sm text-white placeholder-white/60 font-lemon focus:outline-none focus:border-white/40 transition-all duration-300"
              />

              <input
                type="tel"
                value={registerPhoneNum}
                placeholder="Phone Number (Optional)"
                onChange={(e) => setRegisterPhoneNum(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-white/20 bg-white/5 backdrop-blur-sm text-white placeholder-white/60 font-lemon focus:outline-none focus:border-white/40 transition-all duration-300"
              />

              <select
                value={registerCountry}
                onChange={(e) => setRegisterCountry(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-white/20 bg-white/5 backdrop-blur-sm text-white font-lemon focus:outline-none focus:border-white/40 transition-all duration-300"
              >
                <option value="">Select Country</option>
                <option value="US">United States</option>
                <option value="CA">Canada</option>
                <option value="UK">United Kingdom</option>
                <option value="AU">Australia</option>
                <option value="DE">Germany</option>
                <option value="FR">France</option>
                <option value="ES">Spain</option>
                <option value="IT">Italy</option>
                <option value="JP">Japan</option>
                <option value="BR">Brazil</option>
                <option value="MX">Mexico</option>
                <option value="IN">India</option>
                <option value="CN">China</option>
                <option value="KR">South Korea</option>
                <option value="other">Other</option>
              </select>

              <button
                type="submit"
                className="w-full py-4 rounded-2xl border border-white/20 bg-white/5 backdrop-blur-sm text-white font-lemon font-semibold text-xl transition-all duration-300 ease-out hover:bg-white hover:text-black hover:border-white/40 hover:scale-105"
              >
                Create Account
              </button>

              {showPopup && (
                <p className="text-green-400 text-center mt-2 animate-pulse">
                  {popupMessage}
                </p>
              )}

              <p
                className="text-center text-white/70 mt-4 cursor-pointer"
                onClick={() => setIsLogin(true)}
              >
                Already have an account? Log In
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}