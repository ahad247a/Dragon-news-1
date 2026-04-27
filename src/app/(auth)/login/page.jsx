'use client';
import { authClient } from '@/lib/auth-client';
import Link from 'next/link';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { FaEye, FaEyeDropper, FaEyeSlash } from 'react-icons/fa';

const LoginPage = () => {
    const { register,handleSubmit,formState: { errors } } = useForm();

    const [IsShowPassword, setIsShowPassword] = useState(false);

    const handleLoginFunc = async (data) => {
       
        const { data : res, error } = await authClient.signIn.email({
    email: data.email, // required
    password: data.password, // required
    rememberMe: true,
    callbackURL: "/",
   
});
        console.log (res,error);
        
    };


    return (
        <div className='w-11/12 mx-auto min-h-[80vh] flex justify-center items-center bg-slate-100'>

            <div className='p-4 rounded-xl bg-white'>
            <h2 className='font-bold text-3xl mb-5'>Login your account</h2>

            <form className='space-y-4 ' onSubmit={handleSubmit(handleLoginFunc)} >
                <fieldset className="fieldset">
                     <legend className="fieldset-legend">Email</legend>
                      <input type="email" {...register('email', { required: true })} className="input" placeholder="Type your email" />
                      {errors.email && <p className="text-red-500">Email is required</p>}
        
                    </fieldset>
                <fieldset className="fieldset relative">
                     <legend className="fieldset-legend">Password</legend>
                      <input type={ IsShowPassword ? "text" : "password"} {...register('password', { required: true })}                   
                       className="input" placeholder="Type your password" />
                       <span className='absolute right-2 top-4' onClick={()=> setIsShowPassword(!IsShowPassword)}> 
                       <FaEyeSlash/>
                       </span>
                      {errors.password && <p className="text-red-500">Password is required</p>}
        
                    </fieldset>

                    <button className="btn w-full bg-slate-800 text-white">Login</button>
            </form>

            <p className="mt-6">Do not have an account? <Link href="/register" className='text-blue-500'>Register here</Link> </p>
            </div>
        </div>
    );
};

export default LoginPage;