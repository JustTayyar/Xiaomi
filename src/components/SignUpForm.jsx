import React, { useState, useEffect, useRef } from 'react'
import { RiEyeCloseLine } from "react-icons/ri"
import { FaEye } from "react-icons/fa"



function SignUpForm() {
  const dropdownRef = useRef(null);
  
  const [selectedCountry, setSelectedCountry] = useState('Azerbaijan');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [countryFocused, setCountryFocused] = useState(true);
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [confirmPasswordFocused, setConfirmPasswordFocused] = useState(false);
  
  const [countryError, setCountryError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [emailValidationError, setEmailValidationError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [passwordValidationError, setPasswordValidationError] = useState(false);
  const [confirmPasswordError, setConfirmPasswordError] = useState(false);
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isCountryDropdownOpen, setIsCountryDropdownOpen] = useState(false);
  const [searchCountry, setSearchCountry] = useState('');
  const [showCountryInfo, setShowCountryInfo] = useState(false);
  const [showPasswordInfo, setShowPasswordInfo] = useState(false);
  const [showConfirmPasswordInfo, setShowConfirmPasswordInfo] = useState(false);
  const [isAgreed, setIsAgreed] = useState(false);

  // Email validation function
  const validateEmail = (email) => {
    if (email.length < 3) return false;
    if (!email.includes('@')) return false;
    
    // Check if email is all numbers (before @ symbol)
    const emailPart = email.split('@')[0];
    const isAllNumbers = /^\d+$/.test(emailPart);
    
    return !isAllNumbers;
  };

  // Password validation function
  const validatePassword = (password) => {
    if (password.length < 8) return false;
    
    const hasNumbers = /\d/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasUppercase = /[A-Z]/.test(password);
    const hasSpecialChars = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);
    
    // Password must contain numbers, letters (including uppercase), and special characters
    return hasNumbers && (hasLowercase || hasUppercase) && hasUppercase && hasSpecialChars;
  };

  const countriesData = [
    'Turkey', 'Azerbaijan', 'Germany', 'United States', 'Brazil', 'Japan',
    'France', 'Australia', 'Canada', 'India', 'Italy', 'Mexico',
    'Russia', 'Spain', 'China', 'United Kingdom', 'Argentina', 'Netherlands',
    'Belgium', 'Sweden', 'Norway', 'Denmark', 'Poland', 'Austria',
    'Switzerland', 'Greece', 'Portugal', 'Finland', 'Ireland', 'Czech Republic',
    'Hungary', 'Romania', 'Bulgaria', 'Croatia', 'Estonia', 'Latvia',
    'Lithuania', 'Slovakia', 'Slovenia', 'Albania', 'Belarus', 'Ukraine',
    'Georgia', 'Armenia', 'Kazakhstan', 'Pakistan', 'Bangladesh', 'Thailand',
    'Vietnam', 'Malaysia', 'Singapore', 'Indonesia', 'Philippines', 'South Korea',
    'New Zealand', 'South Africa', 'Nigeria', 'Kenya', 'Ghana', 'Morocco',
    'Egypt', 'Algeria', 'Tunisia', 'Libya', 'Sudan', 'Ethiopia'
  ];

  // A-Z sıralanmış ölkələr
  const countries = countriesData.sort((a, b) => a.localeCompare(b));
  
  // Search edilmiş ölkələr
  const filteredCountries = countries.filter(country =>
    country.toLowerCase().includes(searchCountry.toLowerCase())
  );

  // Dropdown kənara vurulanda bağlanması
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsCountryDropdownOpen(false);
        setSearchCountry('');
        setShowCountryInfo(false);
        setCountryFocused(false); // Focus vəziyyətini sıfırla
      }
    };

    if (isCountryDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isCountryDropdownOpen]);

  // Country info toast-unun avtomatik bağlanması
  useEffect(() => {
    if (showCountryInfo) {
      const timer = setTimeout(() => {
        setShowCountryInfo(false);
      }, 5000); // 5 saniyə sonra bağlanır

      return () => clearTimeout(timer);
    }
  }, [showCountryInfo]);

  // Password info toast-unun avtomatik bağlanması
  useEffect(() => {
    if (showPasswordInfo) {
      const timer = setTimeout(() => {
        setShowPasswordInfo(false);
      }, 7000); // 7 saniyə sonra bağlanır

      return () => clearTimeout(timer);
    }
  }, [showPasswordInfo]);

  // Confirm Password info toast-unun avtomatik bağlanması
  useEffect(() => {
    if (showConfirmPasswordInfo) {
      const timer = setTimeout(() => {
        setShowConfirmPasswordInfo(false);
      }, 7000); // 7 saniyə sonra bağlanır

      return () => clearTimeout(timer);
    }
  }, [showConfirmPasswordInfo]);

  const handleSignUp = () => {
    // Clear previous errors
    setCountryError(false);
    setEmailError(false);
    setPasswordError(false);
    setConfirmPasswordError(false);

    // Check if fields are empty
    let hasError = false;
    if (selectedCountry.trim() === '') {
      setCountryError(true);
      hasError = true;
    }
    if (email.trim() === '') {
      setEmailError(true);
      hasError = true;
    }
    if (password.trim() === '') {
      setPasswordError(true);
      hasError = true;
    }
    if (confirmPassword.trim() === '') {
      setConfirmPasswordError(true);
      hasError = true;
    }

    // Check if passwords match
    if (!hasError && password !== confirmPassword) {
      setConfirmPasswordError(true);
      hasError = true;
    }

    if (!hasError) {
      console.log('Sign up successful');
    }
  };

  return (
    <div className="relative">
      {/* Country Select */}
      <div className="relative mb-6" ref={dropdownRef}>
        {/* Country Info Toast */}
        {showCountryInfo && (
          <div className="absolute left-full top-0 ml-3 text-white rounded-lg shadow-lg z-[100] animate-slide-in w-[290px] h-[92px] px-5 py-4" style={{backgroundColor: '#242424'}}>
            {/* Sol ox */}
            <div className="absolute left-[-6px] top-6 w-0 h-0 border-t-[6px] border-t-transparent border-r-[6px] border-b-[6px] border-b-transparent border-r-white"></div>
            
            <div className="flex items-start h-full">
              <svg className="w-4 h-4 text-orange-500 mt-0.5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              <p className="text-xs leading-relaxed">
                We'll store your data in accordance with the laws and regulations of the country or region that you select.
              </p>
            </div>
          </div>
        )}
        <div
          onMouseEnter={() => {
            setShowCountryInfo(true);
          }}
          onMouseLeave={() => {
            setShowCountryInfo(false);
          }}
          onClick={() => {
            setIsCountryDropdownOpen(!isCountryDropdownOpen);
            setCountryFocused(true);
          }}
          onFocus={() => {
            setCountryFocused(true);
            setCountryError(false);
          }}
          onBlur={() => {
            const isFilled = selectedCountry !== '';
            setCountryFocused(isFilled);
          }}
          className={`w-full bg-[#333333] text-white outline-none rounded-md border-2 transition-colors cursor-pointer flex items-center justify-between ${
            countryError ? 'border-red-500' : (countryFocused && isCountryDropdownOpen) ? 'border-orange-500' : 'border-transparent'
          }`}
          style={{ 
            paddingLeft: '20px', 
            paddingRight: '20px', 
            paddingTop: '20px',
            paddingBottom: '10px',
            height: '60px' 
          }}
          tabIndex="0"
        >
          <span className="text-white">
            {selectedCountry}
          </span>
          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
        
        <label 
          className={`absolute left-5 transition-all duration-200 pointer-events-none ${
            (countryFocused && isCountryDropdownOpen) || selectedCountry 
              ? 'top-2 text-xs text-orange-500' 
              : 'top-10 text-base transform -translate-y-6 ' + (countryError ? 'text-red-500' : 'text-gray-400')
          }`}
        >
          Region
        </label>
        
        {isCountryDropdownOpen && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-[#333333] border-2 border-orange-500 rounded-lg shadow-lg z-50">
            {/* Search Input */}
            <div className="relative p-3 border-b border-gray-600">
              <div className="relative">
                <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  value={searchCountry}
                  onChange={(e) => setSearchCountry(e.target.value)}
                  placeholder="Search country..."
                  className="w-full bg-[#444444] text-white text-sm rounded-md border border-gray-600 pl-10 pr-3 py-2 focus:border-orange-500 focus:outline-none transition-colors"
                />
              </div>
            </div>
            
            {/* Countries List */}
            <div className="max-h-40 overflow-y-auto">
              {filteredCountries.length > 0 ? (
                filteredCountries.map((country, index) => (
                  <div
                    key={index}
                    onClick={() => {
                      setSelectedCountry(country);
                      setIsCountryDropdownOpen(false);
                      setCountryError(false);
                      setCountryFocused(false); // Focus vəziyyətini sıfırla
                      setSearchCountry('');
                      setShowCountryInfo(false); // Toast-u bağla
                    }}
                    className="px-5 py-3 hover:bg-gray-600 cursor-pointer border-b border-gray-600 last:border-b-0 text-white"
                  >
                    {country}
                  </div>
                ))
              ) : (
                <div className="px-5 py-3 text-gray-400 text-sm">
                  No countries found
                </div>
              )}
            </div>
          </div>
        )}
        
        {countryError && (
          <p className="text-red-500 text-sm mt-1">
            Please select your country.
          </p>
        )}
      </div>

      {/* Email Input */}
      <div className="relative mb-6">
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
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
          Email
        </label>
        {emailError && (
          <p className="text-red-500 text-sm mt-1">
            Enter your email address.
          </p>
        )}
        {emailValidationError && (
          <p className="text-red-500 text-sm mt-1">
            Email must be at least 3 characters and cannot be all numbers
          </p>
        )}
      </div>

      {/* Password Input */}
      <div className="relative mb-6">
        {/* Password Info Toast */}
        {showPasswordInfo && (
          <div className="absolute left-full top-0 ml-3 text-white rounded-lg shadow-lg z-[100] animate-slide-in w-[320px] h-[140px] px-5 py-4" style={{backgroundColor: '#242424'}}>
            {/* Sol ox */}
            <div className="absolute left-[-6px] top-8 w-0 h-0 border-t-[6px] border-t-transparent border-r-[6px] border-b-[6px] border-b-transparent border-r-white"></div>
            
            <div className="flex items-start h-full">
              <svg className="w-4 h-4 text-orange-500 mt-0.5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              <div className="text-xs leading-relaxed">
                <p className="mb-2">Password length should be between 8 to 16 characters</p>
                <p className="mb-2">Combine at least two of the following: digits, letters (case-sensitive), special symbols.</p>
                <p>Password security level:</p>
              </div>
            </div>
          </div>
        )}
        
        <input
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setPasswordError(false);
            setPasswordValidationError(false);
          }}
          autoComplete="off"
          onFocus={() => {
            setPasswordFocused(true);
            setPasswordError(false);
            setPasswordValidationError(false);
            setShowPasswordInfo(true);
          }}
          onBlur={() => {
            const isFilled = password !== '';
            setPasswordFocused(isFilled);
            setShowPasswordInfo(false);
            if (password.trim() === '') {
              setPasswordError(true);
              setPasswordValidationError(false);
            } else if (password.trim() !== '' && !validatePassword(password)) {
              setPasswordError(false);
              setPasswordValidationError(true);
            } else {
              setPasswordError(false);
              setPasswordValidationError(false);
            }
          }}
          className={`w-full bg-[#333333] text-white outline-none rounded-md border-2 transition-colors ${
            passwordError || passwordValidationError ? 'border-red-500' : passwordFocused ? 'border-orange-500' : 'border-transparent'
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
          className="absolute right-4 top-11 transform -translate-y-6 text-gray-400 hover:text-white transition-colors"
        >
          {showPassword ? <FaEye size={20} /> : <RiEyeCloseLine size={20} />}
        </button>
        <label 
          className={`absolute left-5 transition-all duration-200 pointer-events-none ${
            passwordFocused || password 
              ? 'top-2 text-xs text-orange-500' 
              : 'top-10 text-base transform -translate-y-6 ' + (passwordError || passwordValidationError ? 'text-red-500' : 'text-gray-400')
          }`}
        >
          Set Password
        </label>
        {passwordError && (
          <p className="text-red-500 text-sm mt-1">
           8-16 characters, combining at least 3 of the following: digits, letters, and special symbols.
          </p>
        )}
        {passwordValidationError && (
          <p className="text-red-500 text-sm mt-1">
           Password must be at least 8 characters and include numbers, uppercase letters, and special characters.
          </p>
        )}
      </div>

      {/* Confirm Password Input */}
      <div className="relative mb-3">
        {/* Confirm Password Info Toast */}
        {showConfirmPasswordInfo && (
          <div className="absolute left-full top-0 ml-3 text-white rounded-lg shadow-lg z-[100] animate-slide-in w-[320px] h-[60px] px-5 py-4" style={{backgroundColor: '#242424'}}>
            {/* Sol ox */}
            <div className="absolute left-[-6px] top-6 w-0 h-0 border-t-[6px] border-t-transparent border-r-[6px] border-b-[6px] border-b-transparent border-r-white"></div>
            
            <div className="flex items-center h-full">
              <svg className="w-4 h-4 text-orange-500 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              <div className="text-xs">
                <p>Make sure the passwords you enter are the same</p>
              </div>
            </div>
          </div>
        )}
        
        <input
          type={showConfirmPassword ? "text" : "password"}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          autoComplete="off"
          onFocus={() => {
            setConfirmPasswordFocused(true);
            setConfirmPasswordError(false);
            setShowConfirmPasswordInfo(true);
          }}
          onBlur={() => {
            const isFilled = confirmPassword !== '';
            setConfirmPasswordFocused(isFilled);
            setShowConfirmPasswordInfo(false);
            if (confirmPassword.trim() === '') {
              setConfirmPasswordError(false);
            } else if (password !== confirmPassword) {
              setConfirmPasswordError(true);
            }
          }}
          className={`w-full bg-[#333333] text-white outline-none rounded-md border-2 transition-colors ${
            confirmPasswordError ? 'border-red-500' : confirmPasswordFocused ? 'border-orange-500' : 'border-transparent'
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
          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          className="absolute right-4 top-11 transform -translate-y-6 text-gray-400 hover:text-white transition-colors"
        >
          {showConfirmPassword ? <FaEye size={20} /> : <RiEyeCloseLine size={20} />}
        </button>
        <label 
          className={`absolute left-5 transition-all duration-200 pointer-events-none ${
            confirmPasswordFocused || confirmPassword 
              ? 'top-2 text-xs text-orange-500' 
              : 'top-10 text-base transform -translate-y-6 ' + (confirmPasswordError ? 'text-red-500' : 'text-gray-400')
          }`}
        >
          Enter your password again
        </label>
        {confirmPasswordError && (
          <p className="text-red-500 text-sm mt-1">
            {confirmPassword.trim() === '' ? 'Confirm your password.' : 'Passwords do not match.'}
          </p>
        )}
      </div>

      {/* Password Requirements Text */}
      <div className="mb-4">
        <p className="text-gray-400 text-medium">
          Password must be 8-16 characters and include numbers, uppercase letters, and special characters
        </p>
      </div>

      {/* Terms Agreement Checkbox */}
      <div className="mb-6 flex items-start">
        <input
          type="checkbox"
          id="terms-agreement"
          checked={isAgreed}
          onChange={(e) => setIsAgreed(e.target.checked)}
          className="mr-3"
        />
        <label htmlFor="terms-agreement" className="text-gray-400 text-sm leading-relaxed cursor-pointer">
          I've read and agreed to the Xiaomi Account <span className='text-white underline'>User Agreement</span> and <span className='text-white underline'>Privacy Policy</span>.
        </label>
      </div>

      {/* Sign Up Button */}
      <button 
        onClick={handleSignUp}
        className="w-full h-[60px] bg-orange-500 text-white py-3 rounded-md mb-4 hover:bg-orange-600 transition-colors"
      >
        Sign up
      </button>
    </div>
  )
}

export default SignUpForm
