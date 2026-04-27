'use client';
import { authClient } from '@/lib/auth-client';
import Link from 'next/link';
import Image from "next/image";

import React from "react";
import userAvatar from "@/assets/user.png";
import NavLink from "./NavLink";


const Navbar =  () => {
  const { data: session , isPending } = authClient.useSession()
  const user = session?.user;
  console.log(session);

  return (
    <div className="container mx-auto flex justify-between gap-4 mt-6">
      <div></div>
      <ul className="flex justify-between items-center text-gray-700 gap-3">
        <li>
          <NavLink href={"/"}>Home</NavLink>
        </li>
        <li>
          <NavLink href={"/about-us"}>About</NavLink>
        </li>
        <li>
          <NavLink href={"/career"} className={"text-yellow-500"}>
            Career
          </NavLink>
        </li>
      </ul>

     { isPending ? (
        <p>Loading...</p>
      ) : user ? ( 

      <div className="flex items-center gap-2">
        <h2>hello, {user?.name || 'Guest'}</h2>
        <Image src={ user?.image || userAvatar} alt="User avatar" width={60} height={60} />
        <button className="btn bg-purple-500 text-white" onClick={ async () => await authClient.signOut() }>
          Log out
        </button>
      </div> ) :  
        <button className="btn bg-purple-500 text-white">
          <Link href={"/login"}>Login</Link>
        </button>  }  
    </div>
  );
};

export default Navbar;
