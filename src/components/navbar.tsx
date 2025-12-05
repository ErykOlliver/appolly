import { useState } from "react";
import Button from "./button";

const options = [
    { label: "Home", href: "#" },
    { label: "About", href: "#" },
    { label: "Features", href: "#" },
    { label: "Screenshot", href: "#" },
    { label: "Blog", href: "#" },
]

export default function NavBar() {
    const [IsOpen, setIsOpen] = useState(false);

    return (
        <div className="px-6 fixed w-full h-fit mt-10 font-josefin">
            <nav className='hidden'></nav>
            <div className='flex relative rounded-sm justify-between px-2 py-1.5 bg-white w-full'>
                <div className="w-fit rounded-sm py-6 px-3 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 absolute  bg-white">
                    <img className="w-20 h-auto" src="../../public/images/Logo4-1.webp" alt="" />
                </div>
                <img onClick={() => setIsOpen(true)} src="../../public/icons/menu-line.svg" alt="" />
                <Button button_type="solid" bcolor="Royal-blue" tcolor="white">Download</Button>
            </div>
            {IsOpen && (
                <article>
                    <header></header>
                    <nav>
                        <ul>
                            {
                                options.map((option, index) => (
                                    <li key={index} className="inline-block mr-10">
                                        <Button button_type="ghost" tcolor="white" bcolor="Gray">{option.label}</Button>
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
