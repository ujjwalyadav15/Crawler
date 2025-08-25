"use client";

import { useFormik } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { IconEye, IconEyeOff } from '@tabler/icons-react';
import { Helix } from 'ldrs/react';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";

const LoginSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Email is required'),
  password: Yup.string().required('Password is required'),
});

const LoginPage = () => {
  const router = useRouter();
  const [passwordHidden, setPasswordHidden] = useState(true);

  const loginForm = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: LoginSchema,
    onSubmit: async (values, { setSubmitting }) => {
      try {
        const response = await axios.post('http://localhost:5000/user/authenticate', values);
        toast.success('Login successful! Access Granted.');
        
        sessionStorage.setItem('userId', response.data.payload._id);
        sessionStorage.setItem('token', response.data.token);
        
        router.push('/manage-user');

      } catch (error) {
        console.error('Login failed:', error);
        toast.error('ACCESS DENIED: Invalid Credentials');
      } finally {
        setSubmitting(false);
      }
    },
  });

  const handleGoogleSuccess = (credentialResponse) => {
    const decoded = jwtDecode(credentialResponse.credential);
    
    axios.post('http://localhost:5000/user/google-signin', decoded)
    .then((response) => {
        toast.success('Google Sign-In Successful!');
        sessionStorage.setItem('userId', response.data.payload._id);
        sessionStorage.setItem('token', response.data.token);
        router.push('/manage-user');
    })
    .catch((err) => {
        console.log(err);
        toast.error('Error: Google Sign-In Failed.');
    });
  };

  const handleGoogleError = () => {
      toast.error('Google Login Failed.');
  };

  return (
    <GoogleOAuthProvider clientId="818482412676-01dk4t48avi3tiklieh96ktt9trdbsgt.apps.googleusercontent.com">
      <div className="min-h-screen bg-black flex items-center justify-center p-4 font-mono">
        <div className="w-full max-w-md">
          <div className="bg-gray-900 border-2 border-green-500 rounded-lg shadow-lg shadow-green-500/20 p-8">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-green-400 animate-pulse">SYSTEM LOGIN</h1>
              <p className="mt-2 text-sm text-gray-400">
                No Account?{' '}
                <a className="text-green-500 hover:underline font-semibold" href="/signup">
                  Create Account
                </a>
              </p>
            </div>

            {/* Google Login Button */}
            <div className="mb-4">
                <GoogleLogin
                    onSuccess={handleGoogleSuccess}
                    onError={handleGoogleError}
                    theme="outline"
                    size="large"
                    text="continue_with"
                    shape="rectangular"
                    width="100%"
                    logo_alignment="center"
                />
            </div>
            
            <div className="py-3 flex items-center text-xs text-gray-400 uppercase before:flex-1 before:border-t before:border-gray-600 before:me-6 after:flex-1 after:border-t after:border-gray-600 after:ms-6">
              Or
            </div>

            <form onSubmit={loginForm.handleSubmit}>
              <div className="grid gap-y-6">
                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm mb-2 font-bold text-green-400">
                    {'>'} Email_Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    {...loginForm.getFieldProps('email')}
                    className="py-3 px-4 block w-full bg-gray-800 border border-green-700 rounded-md text-green-300 text-sm shadow-inner focus:border-green-400 focus:ring-green-400"
                    placeholder=""
                  />
                  {loginForm.touched.email && loginForm.errors.email ? (
                    <p className="text-xs text-red-500 mt-2">{loginForm.errors.email}</p>
                  ) : null}
                </div>

                {/* Password */}
                <div>
                  <label htmlFor="password" className="block text-sm mb-2 font-bold text-green-400">
                    {'>'} Password
                  </label>
                  <div className="relative">
                    <input
                      type={passwordHidden ? 'password' : 'text'}
                      id="password"
                      {...loginForm.getFieldProps('password')}
                      className="py-3 px-4 block w-full bg-gray-800 border border-green-700 rounded-md text-green-300 text-sm shadow-inner focus:border-green-400 focus:ring-green-400"
                      placeholder=""
                    />
                    <button
                      type="button"
                      onClick={() => setPasswordHidden(!passwordHidden)}
                      className="absolute top-0 right-0 p-3.5 rounded-e-md text-green-500"
                    >
                      {passwordHidden ? <IconEye size={20} /> : <IconEyeOff size={20} />}
                    </button>
                  </div>
                  {loginForm.touched.password && loginForm.errors.password ? (
                    <p className="text-xs text-red-500 mt-2">{loginForm.errors.password}</p>
                  ) : null}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loginForm.isSubmitting}
                  className="w-full py-3 px-4 inline-flex justify-center items-center gap-x-2 text-sm font-semibold rounded-md border border-transparent bg-green-600 text-black hover:bg-green-500 disabled:opacity-50 shadow-lg shadow-green-500/30"
                >
                  {loginForm.isSubmitting ? <Helix size="25" speed="2.5" color="black" /> : 'EXECUTE'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </GoogleOAuthProvider>
  );
};

export default LoginPage;
