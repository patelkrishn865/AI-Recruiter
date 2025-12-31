'use client'
import { Button } from "@/components/ui/button";
import { supabase } from "@/services/supabaseClient";
import Image from "next/image";
import React from "react";

const Login = () => {

    const signInWithGoogle = async () => {
        const {error} = await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
        redirectTo: `${window.location.origin}/dashboard`,
      },
        })

        if(error) {
            console.error('Error:', error.message)
        }
    }

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <div className="flex flex-col items-center border p-8 rounded-2xl">
        <Image
          src={"/logo.png"}
          alt="logo"
          width={400}
          height={100}
          className="w-45"
        />
        <div className="flex flex-col items-center">
          <Image
            src={"/login.png"}
            alt="login"
            width={600}
            height={400}
            className="w-100 h-62.5 rounded-2xl"
          />
          <h2 className="font-bold text-2xl text-center mt-5">Welcome to AiCruiter</h2>
          <p className="text-gray-500 text-center">
            Sign In With Google Authentication
          </p>
          <Button className="bg-blue-500 w-full mt-7" onClick={signInWithGoogle}>Login with Google</Button>
        </div>
      </div>
    </div>
  );
};

export default Login;
