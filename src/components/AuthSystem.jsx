// import { useState } from 'react';
// import { Lock, Mail, User, LogOut } from 'lucide-react';

// export default function AuthSystem() {
//   const [currentView, setCurrentView] = useState('login');   // 'login' or 'register'
//   const [isAuthenticated, setIsAuthenticated] = useState(false);  // true or false
//   const [currentUser, setCurrentUser] = useState(null);  // { id, name, email } or null
//   const [users, setUsers] = useState([]);           // Array of user objects
//   //const [showPassword, setShowPassword] = useState(false);
  
//   const [formData, setFormData] = useState({  // name, email, password, confirmPassword
//     name: '',
//     email: '',
//     password: '',
//     confirmPassword: ''
//   });
  
//   const [errors, setErrors] = useState({});   // Validation errors

//   const handleInputChange = (e) => {        // Handle input changes
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//     setErrors({ ...errors, [e.target.name]: '' });
//   };

//   const validateRegister = () => {         // Validate registration form
//     const newErrors = {};
       
//     if (!formData.name.trim()) {
//       newErrors.name = 'Name is required';
//     }
    
//     if (!formData.email.trim()) {
//       newErrors.email = 'Email is required';
//     } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
//       newErrors.email = 'Email is invalid';
//     }
    
//     if (!formData.password) {
//       newErrors.password = 'Password is required';
//     } else if (formData.password.length < 6) {
//       newErrors.password = 'Password must be at least 6 characters';
//     }
    
//     if (formData.password !== formData.confirmPassword) {
//       newErrors.confirmPassword = 'Passwords do not match';
//     }
    
//     if (users.find(u => u.email === formData.email)) {
//       newErrors.email = 'Email already registered';
//     }
    
//     return newErrors;
//   };

//   const validateLogin = () => {        // Validate login form
//     const newErrors = {};
    
//     if (!formData.email.trim()) {
//       newErrors.email = 'Email is required';
//     }
    
//     if (!formData.password) {
//       newErrors.password = 'Password is required';
//     }
    
//     return newErrors;
//   };

//   const handleRegister = (e) => {               // Handle registration
//     e.preventDefault();
//     const newErrors = validateRegister();
    
//     if (Object.keys(newErrors).length === 0) {
//       const newUser = {
//         id: Date.now(),
//         name: formData.name,
//         email: formData.email,
//         password: formData.password
//       };
      
//       setUsers([...users, newUser]);
//       setFormData({ name: '', email: '', password: '', confirmPassword: '' });
//       setCurrentView('login');
//       alert('Registration successful! Please login.');
//     } else {
//       setErrors(newErrors);
//     }
//   };

//   const handleLogin = (e) => {                // Handle login 
//     e.preventDefault();
//     const newErrors = validateLogin();
    
//     if (Object.keys(newErrors).length === 0) {
//       const user = users.find(
//         u => u.email === formData.email && u.password === formData.password
//       );
      
//       if (user) {
//         setIsAuthenticated(true);
//         setCurrentUser(user);
//         setFormData({ name: '', email: '', password: '', confirmPassword: '' });
//       } else {
//         setErrors({ email: 'Invalid email or password' });
//       }
//     } else {
//       setErrors(newErrors);
//     }
//   };

//   const handleLogout = () => {
//     setIsAuthenticated(false);
//     setCurrentUser(null);
//     setFormData({ name: '', email: '', password: '', confirmPassword: '' });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (currentView === 'login') {
//       handleLogin(e);
//     } else {
//       handleRegister(e);
//     }
//   };

//   if (isAuthenticated && currentUser) {             // Authenticated view
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 flex items-center justify-center p-4">
//         <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
//           <div className="text-center">
//             <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
//               <User className="w-10 h-10 text-white" />
//             </div>
//             <h2 className="text-3xl font-bold text-gray-800 mb-2">Welcome!</h2>
//             <p className="text-xl text-gray-600 mb-6">{currentUser.name}</p>
//             <p className="text-gray-500 mb-8">{currentUser.email}</p>
            
//             <button
//               onClick={handleLogout}
//               className="w-full bg-gradient-to-r from-red-500 to-pink-500 text-white py-3 rounded-lg font-semibold hover:from-red-600 hover:to-pink-600 transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
//             >
//               <LogOut className="w-5 h-5" />
//               Logout
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 flex items-center justify-center p-4">
//       <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
//         <div className="text-center mb-8">
//           <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
//             {currentView === 'login' ? 'Welcome Back' : 'Create Account'}
//           </h1>
//           <p className="text-gray-500">
//             {currentView === 'login' 
//               ? 'Login to continue to your account' 
//               : 'Sign up to get started'}
//           </p>
//         </div>

//         <div className="flex gap-2 mb-6">
//           <button
//             onClick={() => {
//               setCurrentView('login');
//               setErrors({});
//               setFormData({ name: '', email: '', password: '', confirmPassword: '' });
//             }}
//             className={`flex-1 py-2 rounded-lg font-semibold transition-all ${
//               currentView === 'login'
//                 ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md'
//                 : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
//             }`}
//           >
//             Login
//           </button>
//           <button
//             onClick={() => {
//               setCurrentView('register');
//               setErrors({});
//               setFormData({ name: '', email: '', password: '', confirmPassword: '' });
//             }}
//             className={`flex-1 py-2 rounded-lg font-semibold transition-all ${
//               currentView === 'register'
//                 ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md'
//                 : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
//             }`}
//           >
//             Register
//           </button>
//         </div>

//         <div>
//           {currentView === 'register' && (
//             <div className="mb-4">
//               <label className="block text-gray-700 font-semibold mb-2">Name</label>
//               <div className="relative">
//                 <User className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
//                 <input
//                   type="text"
//                   name="name"
//                   value={formData.name}
//                   onChange={handleInputChange}
//                   className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 transition-colors"
//                   placeholder="Enter your name"
//                 />
//               </div>
//               {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
//             </div>
//           )}

//           <div className="mb-4">
//             <label className="block text-gray-700 font-semibold mb-2">Email</label>
//             <div className="relative">
//               <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
//               <input
//                 type="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={handleInputChange}
//                 className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 transition-colors"
//                 placeholder="Enter your email"
//               />
//             </div>
//             {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
//           </div>

//           <div className="mb-4">
//             <label className="block text-gray-700 font-semibold mb-2">Password</label>
//             <div className="relative">
//               <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
//               <input
//                 type= "password"
//                 name="password"
//                 value={formData.password}
//                 onChange={handleInputChange}
//                 className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 transition-colors"
//                 placeholder="Enter your password"
//               />
//             </div>
//             {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
//           </div>

//           {currentView === 'register' && (
//             <div className="mb-6">
//               <label className="block text-gray-700 font-semibold mb-2">Confirm Password</label>
//               <div className="relative">
//                 <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                
//                 <input
//                   type="password"
//                   name="confirmPassword"
//                   value={formData.confirmPassword}
//                   onChange={handleInputChange}
//                   className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 transition-colors"
//                   placeholder="Confirm your password"
                  
//                 />
                
//               </div>
//               {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
//             </div>
//           )}

//           <button
//             onClick={handleSubmit}
            
//             className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-xl font-semibold 
//              hover:from-purple-700 hover:to-pink-700 transition-all duration-300 shadow-lg hover:shadow-2xl 
//              transform hover:scale-[1.02] active:scale-[0.98]"
//           >
//             {currentView === 'login' ? 'Login' : 'Register' }
            
            
            
//           </button>
//         </div>

//         {currentView === 'login' && (
//           <p className="text-center text-gray-600 mt-4">
//             Don't have an account?{' '}
//             <button
//               onClick={() => {
//                 setCurrentView('register');
//                 setErrors({});
//                 setFormData({ name: '', email: '', password: '', confirmPassword: '' });
//               }}
//               className="text-purple-600 font-semibold hover:text-purple-700 underline"
//             >
//               Sign up
//             </button>
//           </p>
//         )}
//       </div>
//     </div>
//   );
// }



import { useState } from 'react';
import { Lock, Mail, User, LogOut } from 'lucide-react';

export default function AuthSystem() {
  const [currentView, setCurrentView] = useState('login');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validateRegister = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    if (users.find(u => u.email === formData.email)) {
      newErrors.email = 'Email already registered';
    }
    return newErrors;
  };

  const validateLogin = () => {
    const newErrors = {};
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';
    return newErrors;
  };

  const handleRegister = (e) => {
    e.preventDefault();
    const newErrors = validateRegister();
    if (Object.keys(newErrors).length === 0) {
      const newUser = {
        id: Date.now(),
        name: formData.name,
        email: formData.email,
        password: formData.password
      };
      setUsers([...users, newUser]);
      setFormData({ name: '', email: '', password: '', confirmPassword: '' });
      setCurrentView('login');
      alert('Registration successful! Please login.');
    } else {
      setErrors(newErrors);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const newErrors = validateLogin();
    if (Object.keys(newErrors).length === 0) {
      const user = users.find(
        u => u.email === formData.email && u.password === formData.password
      );
      if (user) {
        setIsAuthenticated(true);
        setCurrentUser(user);
        setFormData({ name: '', email: '', password: '', confirmPassword: '' });
      } else {
        setErrors({ email: 'Invalid email or password' });
      }
    } else {
      setErrors(newErrors);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    setFormData({ name: '', email: '', password: '', confirmPassword: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (currentView === 'login') {
      handleLogin(e);
    } else {
      handleRegister(e);
    }
  };

  if (isAuthenticated && currentUser) {
    return (
      <div className="h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 via-pink-500 to-red-500 p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <User className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Welcome!</h2>
          <p className="text-lg text-gray-600">{currentUser.name}</p>
          <p className="text-gray-500 mb-8">{currentUser.email}</p>
          <button
            onClick={handleLogout}
            className="w-full bg-gradient-to-r from-red-500 to-pink-500 text-white py-3 rounded-lg font-semibold hover:from-red-600 hover:to-pink-600 transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 via-pink-500 to-red-500 p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            {currentView === 'login' ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className="text-gray-500">
            {currentView === 'login' 
              ? 'Login to continue' 
              : 'Sign up to get started'}
          </p>
        </div>

        <div className="flex gap-2 mb-6">
          <button
            onClick={() => {
              setCurrentView('login');
              setErrors({});
              setFormData({ name: '', email: '', password: '', confirmPassword: '' });
            }}
            className={`flex-1 py-2 rounded-lg font-semibold transition-all ${
              currentView === 'login'
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Login
          </button>
          <button
            onClick={() => {
              setCurrentView('register');
              setErrors({});
              setFormData({ name: '', email: '', password: '', confirmPassword: '' });
            }}
            className={`flex-1 py-2 rounded-lg font-semibold transition-all ${
              currentView === 'register'
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {currentView === 'register' && (
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Name</label>
              <div className="relative">
                <User className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500"
                  placeholder="Enter your name"
                />
              </div>
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>
          )}

          <div>
            <label className="block text-gray-700 font-semibold mb-1">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500"
                placeholder="Enter your email"
              />
            </div>
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500"
                placeholder="Enter your password"
              />
            </div>
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
          </div>

          {currentView === 'register' && (
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500"
                  placeholder="Confirm password"
                />
              </div>
              {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg hover:shadow-xl"
          >
            {currentView === 'login' ? 'Login' : 'Register'}
          </button>
        </form>

        {currentView === 'login' && (
          <p className="text-center text-gray-600 mt-4">
            Don't have an account?{' '}
            <button
              type="button"
              onClick={() => {
                setCurrentView('register');
                setErrors({});
                setFormData({ name: '', email: '', password: '', confirmPassword: '' });
              }}
              className="text-purple-600 font-semibold hover:text-purple-700 underline"
            >
              Sign up
            </button>
          </p>
        )}
      </div>
    </div>
  );
}

