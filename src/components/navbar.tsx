import React from 'react'

export default function NavBar() {
    return (
        <div>
            <nav className='hidden'></nav>
            <div className='flex'>
                <div>
                    <img src="../../public/images/Logo4-1.webp" alt="" />
                </div>
                <img src="../../public/icons/menu-line.svg" alt="" />
                <button>Download</button>
            </div>
        </div>
    )
}
