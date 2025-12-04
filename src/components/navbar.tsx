import Text from "../ui-kit/text";

export default function NavBar() {
    return (
        <div className="px-6 fixed w-full h-fit mt-10 font-josefin">
            <nav className='hidden'></nav>
            <div className='flex relative rounded-sm justify-between px-2 py-1.5 bg-white w-full'>
                <div className="w-fit rounded-sm py-6 px-3 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 absolute  bg-white">
                    <img className="w-20 h-auto" src="../../public/images/Logo4-1.webp" alt="" />
                </div>
                <img src="../../public/icons/menu-line.svg" alt="" />
                <button className="text-xs uppercase bg-Royal-blue text-white p-2 rounded-sm">Download</button>
            </div>
        </div>
    )
}
