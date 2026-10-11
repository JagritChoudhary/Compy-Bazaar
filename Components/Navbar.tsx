"use client"
import ThemeChanger from "@/Components/ui/ThemeChanger";
import { Store } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";
import { useAuth, useClerk } from "@clerk/nextjs";
import { usePathname } from "next/navigation";
const Navbar = () => {

    const { isSignedIn } = useAuth();
    const{signOut} = useClerk()
    const logOutHandler = async()=>{
        await signOut({
          redirectUrl:"/sign-in"
        })
    }
    const pathname = usePathname()
  return (
    <nav className="flex w-full justify-between items-center  sticky top-0 z-50  px-4 py-5  ">
      <div className="flex gap-2 justify-center items-center">
        <Store></Store>
        <Link href={"/"}>
          <h1 className="text-xl tracking-tighter font-bold">CompyBazzar</h1>
        </Link>
      </div>

      <div className="flex gap-2 items-center justify-center">
       
          {
            pathname=="/" && !isSignedIn ?(<div className="flex justify-center items-center gap-2">
              
              <Button variant="ghost" className="border border-primary/20 p-5 font-light">
          <Link href={"/sign-in"}>Sign-in</Link>
        </Button><Button className="font-light p-5 bg-white"><Link href={"/sign-up"}>Register</Link></Button>
            </div>
              
              
            ): isSignedIn ? (
    <Button onClick={logOutHandler} className="cursor-pointer">
      Logout
    </Button>
  ) : null
}
        <ThemeChanger></ThemeChanger>
      </div>
    </nav>)
  
};
export default Navbar;
