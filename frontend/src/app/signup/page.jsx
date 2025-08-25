'use client';
import { IconEye, IconEyeOff } from '@tabler/icons-react';
import { useFormik } from 'formik';
import React, { useState } from 'react';
import * as Yup from 'yup';
import { Helix } from 'ldrs/react';
import 'ldrs/react/Helix.css';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";

// Validation schema for the regular form
const SignupSchema = Yup.object().shape({
  name: Yup.string()
    .min(2, 'Too Short!')
    .max(50, 'Too Long!')
    .required('Name is required'),
  email: Yup.string().email('Invalid email').required('Required'),
  password: Yup.string()
    .required('Password is required')
    .matches(/[a-z]/, 'Must contain a lowercase letter')
    .matches(/[A-Z]/, 'Must contain an uppercase letter')
    .matches(/[0-9]/, 'Must contain a number')
    .matches(/[\W]/, 'Must contain a special character'),
  confirmPassword: Yup.string()
    .required('Confirm password is required')
    .oneOf([Yup.ref('password'), null], 'Passwords must match'),
});

const Signup = () => {
  const [passwordHidden, setPasswordHidden] = useState(true);
  const [confirmPasswordHidden, setConfirmPasswordHidden] = useState(true);
  const router = useRouter();

  const signupForm = useFormik({
    initialValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
    onSubmit: (values, { setSubmitting }) => {
      axios.post('http://localhost:5000/user/add', values)
        .then((result) => {
          toast.success('User registered successfully. Welcome to the system.');
          sessionStorage.setItem('userId', result.data._id);
          router.push('/manage-user');
        })
        .catch((err) => {
          console.log(err);
          toast.error('Error: Registration Failed.');
        })
        .finally(() => {
            setSubmitting(false);
        });
    },
    validationSchema: SignupSchema,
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
              <h1 className="text-4xl font-bold text-green-400 animate-pulse">CREATE ACCOUNT</h1>
              <p className="mt-2 text-sm text-gray-400">
                Already have access?{' '}
                <a className="text-green-500 hover:underline font-semibold" href="/login">
                  Login Here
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

            <form onSubmit={signupForm.handleSubmit}>
              <div className="grid gap-y-6">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm mb-2 font-bold text-green-400">
                    {'>'} Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    {...signupForm.getFieldProps('name')}
                    className="py-3 px-4 block w-full bg-gray-800 border border-green-700 rounded-md text-green-300 text-sm shadow-inner focus:border-green-400 focus:ring-green-400"
                    placeholder="Enter your name"
                  />
                  {signupForm.touched.name && signupForm.errors.name ? (
                    <p className="text-xs text-red-500 mt-2">{signupForm.errors.name}</p>
                  ) : null}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm mb-2 font-bold text-green-400">
                    {'>'} Email_Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    {...signupForm.getFieldProps('email')}
                    className="py-3 px-4 block w-full bg-gray-800 border border-green-700 rounded-md text-green-300 text-sm shadow-inner focus:border-green-400 focus:ring-green-400"
                    placeholder="user@matrix.com"
                  />
                  {signupForm.touched.email && signupForm.errors.email ? (
                    <p className="text-xs text-red-500 mt-2">{signupForm.errors.email}</p>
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
                      {...signupForm.getFieldProps('password')}
                      className="py-3 px-4 block w-full bg-gray-800 border border-green-700 rounded-md text-green-300 text-sm shadow-inner focus:border-green-400 focus:ring-green-400"
                      placeholder="************"
                    />
                    <button
                      type="button"
                      onClick={() => setPasswordHidden(!passwordHidden)}
                      className="absolute top-0 right-0 p-3.5 rounded-e-md text-green-500"
                    >
                      {passwordHidden ? <IconEye size={20} /> : <IconEyeOff size={20} />}
                    </button>
                  </div>
                  {signupForm.touched.password && signupForm.errors.password ? (
                    <p className="text-xs text-red-500 mt-2">{signupForm.errors.password}</p>
                  ) : null}
                </div>

                {/* Confirm Password */}
                <div>
                  <label htmlFor="confirmPassword" className="block text-sm mb-2 font-bold text-green-400">
                    {'>'} Confirm_Password
                  </label>
                  <div className="relative">
                    <input
                      type={confirmPasswordHidden ? 'password' : 'text'}
                      id="confirmPassword"
                      {...signupForm.getFieldProps('confirmPassword')}
                      className="py-3 px-4 block w-full bg-gray-800 border border-green-700 rounded-md text-green-300 text-sm shadow-inner focus:border-green-400 focus:ring-green-400"
                      placeholder="************"
                    />
                    <button
                      type="button"
                      onClick={() => setConfirmPasswordHidden(!confirmPasswordHidden)}
                      className="absolute top-0 right-0 p-3.5 rounded-e-md text-green-500"
                    >
                      {confirmPasswordHidden ? <IconEye size={20} /> : <IconEyeOff size={20} />}
                    </button>
                  </div>
                  {signupForm.touched.confirmPassword && signupForm.errors.confirmPassword ? (
                    <p className="text-xs text-red-500 mt-2">{signupForm.errors.confirmPassword}</p>
                  ) : null}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={signupForm.isSubmitting}
                  className="w-full mt-4 py-3 px-4 inline-flex justify-center items-center gap-x-2 text-sm font-semibold rounded-md border border-transparent bg-green-600 text-black hover:bg-green-500 disabled:opacity-50 shadow-lg shadow-green-500/30"
                >
                  {signupForm.isSubmitting ? <Helix size="25" speed="2.5" color="black" /> : 'REGISTER'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </GoogleOAuthProvider>
  );
};

export default Signup;
