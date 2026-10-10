import ThemeChanger from "@/Components/ui/ThemeChanger"
import { Store } from "lucide-react"
import { Button } from "./ui/button"
import Link from "next/link"
const Navbar = ()=>{
return(
    <nav className="flex w-full justify-between items-center  sticky top-0 z-50 border-b border-gray-900 dark:border-gray-400 px-4 py-5">
        <div className="flex gap-2 justify-center items-center">
           <Store></Store>
            <Link href={"/"}><h1 className="text-xl tracking-tighter font-bold">CompyBazzar</h1></Link>
        </div>

        <div>
            <Button>
                <Link href={"/sign-up"}>Sign-up</Link>
            </Button>
            <ThemeChanger></ThemeChanger>
        </div>
    </nav>
)
}
export default Navbar