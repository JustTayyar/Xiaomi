import React, { useState, useEffect } from 'react'
import { RiEyeCloseLine } from "react-icons/ri"
import { FaEye } from "react-icons/fa"
import { useSearchParams } from 'react-router-dom'
import LoginNavbar from './LoginNavbar'
import SignUpForm from './SignUpForm'

function Login() {
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState('signin');
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [loginError, setLoginError] = useState(false);
  const [emailValidationError, setEmailValidationError] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Email validation function
  const validateEmail = (email) => {
    return email.includes('@') && email.length > 0;
  };

  // URL parametrinə görə tab-ı təyin et
  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab === 'signup') {
      setActiveTab('signup');
    } else {
      setActiveTab('signin');
    }
  }, [searchParams]);

  const handleSignIn = () => {
    // Clear previous errors
    setEmailError(false);
    setPasswordError(false);
    setLoginError(false);

    // Check if fields are empty
    let hasError = false;
    if (email.trim() === '') {
      setEmailError(true);
      hasError = true;
    }
    if (password.trim() === '') {
      setPasswordError(true);
      hasError = true;
    }

    // If fields are filled but credentials are wrong, show login error
    if (!hasError) {
      // Here you would normally check credentials against a backend
      // For demo purposes, we'll always show error for non-empty fields
      setLoginError(true);
    }
  };

  return (
    <div className="flex h-screen">
      {/* Left Side - Banner */}
      <div 
        className="bg-cover bg-center bg-no-repeat"
        style={{
          width: '375px',
          height: '868.200px',
          backgroundImage: 'url(/assets/dataimg/bnr.jpg)'
        }}
      >
      </div>

      {/* Right Side - Login/Signup Area */}
      <div className="flex-1 bg-black h-[868.200px]" style={{ padding: '20px' }}>
        {/* Navbar */}
        <LoginNavbar />

        
                {/* Form Container */}
        <div className="flex justify-center items-center flex-1">
          <div 
            className="bg-[#242424] rounded-lg"
            style={{
              width: '450px',
              height: activeTab === 'signup' ? '722.2px' : '592.912px',
              padding: '40px 45px'
            }}
          >
            {/* Tab Headers */}
            <div className="flex gap-8 mb-3">
              <button 
                className="relative pb-2 text-lg font-bold text-white"
                onClick={() => setActiveTab('signin')}
              >
                Sign in
                {activeTab === 'signin' && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-orange-500 rounded"></div>
                )}
              </button>
              <button 
                className="relative pb-2 text-lg font-bold text-white"
                onClick={() => setActiveTab('signup')}
              >
                Sign up
                {activeTab === 'signup' && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-orange-500 rounded"></div>
                )}
              </button>
            </div>

            {/* Sign In Form */}
            {activeTab === 'signin' && (
              <div>
                {/* Email Input */}
                <div className="relative mb-6">
                  <input
                    type="text"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setLoginError(false);
                      setEmailError(false);
                      setEmailValidationError(false);
                    }}
                    onFocus={() => {
                      setEmailFocused(true);
                      setEmailError(false);
                      setEmailValidationError(false);
                    }}
                    onBlur={() => {
                      const isFilled = email !== '';
                      setEmailFocused(isFilled);
                      if (email.trim() === '') {
                        setEmailError(true);
                        setEmailValidationError(false);
                      } else if (email.trim() !== '' && !validateEmail(email)) {
                        setEmailError(false);
                        setEmailValidationError(true);
                      } else {
                        setEmailError(false);
                        setEmailValidationError(false);
                      }
                    }}
                    className={`w-full bg-[#333333] text-white outline-none rounded-md border-2 transition-colors ${
                      emailError || emailValidationError ? 'border-red-500' : emailFocused ? 'border-orange-500' : 'border-transparent'
                    }`}
                    style={{ 
                      paddingLeft: '20px', 
                      paddingRight: '20px', 
                      paddingTop: '20px',
                      paddingBottom: '10px',
                      height: '60px' 
                    }}
                  />
                  <label 
                    className={`absolute left-5 transition-all duration-200 pointer-events-none ${
                      emailFocused || email 
                        ? 'top-2 text-xs text-orange-500' 
                        : 'top-10 text-base transform -translate-y-6 ' + (emailError || emailValidationError ? 'text-red-500' : 'text-gray-400')
                    }`}
                  >
                    Email/Phone/Xiaomi Account
                  </label>
                  {emailError && (
                    <p className="text-red-500 text-sm mt-1">
                      Enter your email address or phone number.
                    </p>
                  )}
                  {emailValidationError && (
                    <p className="text-red-500 text-sm mt-1">
                      Invalid email
                    </p>
                  )}
                </div>

                {/* Password Input */}
                <div className="relative mb-8">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setLoginError(false);
                    }}
                    onFocus={() => {
                      setPasswordFocused(true);
                      setPasswordError(false);
                    }}
                    onBlur={() => {
                      const isFilled = password !== '';
                      setPasswordFocused(isFilled);
                      if (password.trim() === '') {
                        setPasswordError(true);
                      }
                    }}
                    className={`w-full bg-[#333333] text-white outline-none rounded-md border-2 transition-colors ${
                      passwordError ? 'border-red-500' : passwordFocused ? 'border-orange-500' : 'border-transparent'
                    }`}
                    style={{ 
                      paddingLeft: '20px', 
                      paddingRight: '50px', 
                      paddingTop: '20px',
                      paddingBottom: '10px',
                      height: '60px' 
                    }}
                  />
                  
                  {/* Eye Icon */}
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-7.5 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                  >
                    {showPassword ? <FaEye size={20} /> : <RiEyeCloseLine size={20} />}
                  </button>
                  <label 
                    className={`absolute left-5 transition-all duration-200 pointer-events-none ${
                      passwordFocused || password 
                        ? 'top-2 text-xs text-orange-500' 
                        : 'top-10 text-base transform -translate-y-6 ' + (passwordError ? 'text-red-500' : 'text-gray-400')
                    }`}
                  >
                    Password
                  </label>
                  {passwordError && (
                    <p className="text-red-500 text-sm mt-1">
                      Enter your password.
                    </p>
                  )}
                  {loginError && (
                    <p className="text-red-500 text-sm mt-1">
                      The account ID or password you entered is incorrect.
                    </p>
                  )}
                </div>

                {/* Sign In Button */}
                <button 
                  onClick={handleSignIn}
                  className="w-full h-[60px] bg-orange-500 text-white py-3 rounded-md mb-4 hover:bg-orange-600 transition-colors"
                >
                  Sign in
                </button>

                {/* Sign In with Google */}
                <button className="w-full h-[60px] border border-gray-600 text-white py-3 rounded-md mb-1 bg-blue-500 transition-colors flex items-center relative">
                  <div className="absolute left-0 w-14 h-14 bg-white rounded flex items-center justify-center">
                    <svg width="28" height="28" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                  </div>
                  <span className="w-full text-center">Sign in with Google</span>
                </button>

                {/* Forgot Password */}
                <div className="text-left mb-0.5">
                  <a href="#" className="text-orange-500 hover:text-orange-400 text-sm">
                    Forgot Password?
                  </a>
                </div>

                {/* More Options */}
                <div className="text-center mb-4">
                  <span className="text-gray-400 text-sm">More options</span>
                </div>

                {/* Facebook Logo */}
                <div className="flex justify-center">
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-700 transition-colors">
                    <span className="text-white font-bold text-lg">f</span>
                  </div>
                </div>
              </div>
            )}

            {/* Sign Up Form - Placeholder */}
            {activeTab === 'signup' && (
              <SignUpForm />
            )}
          </div>
        </div>
        
        {/* Content will be added step by step */}
      </div>
    </div>
  )
}

export default Login