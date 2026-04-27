'use client';
import { authClient } from '@/lib/auth-client';
import Link from 'next/link';
import React from 'react';
import { useForm } from 'react-hook-form';

const RegisterPage = () => {
    const { register,handleSubmit,formState: { errors } } = useForm();

    const handleRegisterFunc = async (data) => {
       const {name,photoUrl,email,password} = data;
        
        const {  data : res, error }  = await authClient.signUp.email({
            name: name, // required
            email: email, // required
            password: password, // required
            image: photoUrl,
            callbackURL: "/",
        })
        console.log (res,error);
        if (error) {   
            alert("Registration failed: " + error.message);
        } else {
            alert("Registration successful:", res);
        }
        
    };


    return (
        <div className='w-11/12 mx-auto min-h-[80vh] flex justify-center items-center bg-slate-100'>

            <div className='p-4 rounded-xl bg-white'>
            <h2 className='font-bold text-3xl mb-5'>Register your account</h2>

            <form className='space-y-4 ' onSubmit={handleSubmit(handleRegisterFunc)} >
                <fieldset className="fieldset">
                     <legend className="fieldset-legend">Name</legend>
                      <input type="text" {...register('name', { required: true })} className="input" placeholder="Type your name" />
                      {errors.name && <p className="text-red-500">Name is required</p>}
        
                    </fieldset>
                <fieldset className="fieldset">
                     <legend className="fieldset-legend">Photo URL</legend>
                      <input type="text" {...register('photoUrl', { required: true })} className="input" placeholder="Type your photo URL" />
                      {errors.photoUrl && <p className="text-red-500">Photo URL is required</p>}
        
                    </fieldset>
                <fieldset className="fieldset">
                     <legend className="fieldset-legend">Email</legend>
                      <input type="email" {...register('email', { required: true })} className="input" placeholder="Type your email" />
                      {errors.email && <p className="text-red-500">Email is required</p>}
        
                    </fieldset>
                <fieldset className="fieldset">
                     <legend className="fieldset-legend">Password</legend>
                      <input type="password" {...register('password', { required: true })} className="input" placeholder="Type your password" />
                      {errors.password && <p className="text-red-500">Password is required</p>}
        
                    </fieldset>

                    <button className="btn w-full bg-slate-800 text-white">Register</button>
            </form>

            
            </div>
        </div>
    );
};

export default RegisterPage;
