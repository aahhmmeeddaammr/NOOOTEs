import Link from "next/link";
import React, { PropsWithChildren } from "react";

const Layout = ({ children }: PropsWithChildren) => {
  return (
    <main>
      <nav className="bg-blue-400 text-white fixed top-0 left-0 right-0">
        <div className="main-container flex justify-between py-5 ">
          <div className="text-xl font-bold">Notes App</div>
          <ul className="flex gap-3">
            <li>
              <Link href={"/login"}>Singin</Link>
            </li>
            <li>
              <Link href={"/signup"}>Singup</Link>
            </li>
          </ul>
        </div>
      </nav>

      <div className="flex justify-center items-center h-svh">
        <div className="w-6/12">{children}</div>
      </div>
    </main>
  );
};

export default Layout;
