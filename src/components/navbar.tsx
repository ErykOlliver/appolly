import { useEffect, useState } from "react";
import Button from "../ui-kit/button";
import { X } from "lucide-react";

const options = [
    { label: "Home", href: "#" },
    { label: "About", href: "#" },
    { label: "Features", href: "#" },
    { label: "Screenshot", href: "#" },
    { label: "Blog", href: "#" },
]

export default function NavBar() {
    const [IsOpen, setIsOpen] = useState(false);

    useEffect(() => {
        if (IsOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    }, [IsOpen])

    return (
        <div className="px-6 fixed w-full h-fit mt-10 font-josefin z-20">
            <nav className='hidden'></nav>
            <div className='flex relative rounded-sm shadow-sm items-center justify-between pl-2 pr-1 py-1.5 bg-white w-full'>
                <div className="w-fit rounded-sm shadow-md py-6 px-3 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 absolute  bg-white">
                    <img className="w-20 h-auto" src="../../public/images/Logo4-1.webp" alt="" />
                </div>
                <img className="size-7" onClick={() => setIsOpen(true)} src="../../public/icons/menu-line.svg" alt="" />
                <Button size="h8" button_type="solid" bcolor="Royal-blue" tcolor="white">Download</Button>
            </div>
            {IsOpen && (
                <article className=" w-fit bg-white absolute shadow-lg top-0 px-5 py-6 rounded-xl">
                    <header className="w-full flex items-center justify-end">
                        <X className="size-7 right-0 bg-Royal-blue text-white rounded-full p-1" onClick={() => setIsOpen(false)} />
                    </header>
                    <nav className="mt-2">
                        <ul className="flex flex-col gap-1.5">
                            {
                                options.map((option, index) => (
                                    <li key={index} >
                                        <Button size="h6" cap="uppercase" button_type="ghost" tcolor="Black">{option.label}</Button>
                                    </li>
                                ))
                            }
                        </ul>
                    </nav>
                </article>
            )}
        </div>
    )
}
