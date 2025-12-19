import Input from '../ui-kit/input'
import Text from '../ui-kit/text'

const links = [
    'About',
    'Features',
    'Screeshot',
    'Blog',
]

export default function Footer() {
    return (
        <footer className="flex flex-col justify-start pt-40 pb-5 gap-10 items-center w-full min-h-screen bg-Black px-6">
            <header className="flex flex-col justify-start items-center gap-5 w-full">
                <Text cap="uppercase" size="h5" alighn="text-left" line_height="h5" color="white" tag="h5">
                    Logo
                </Text>
                <Text size="h7" line_height="h7" alighn="text-left" color="white" tag="p">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae. Est tellus vitae, nullam lobortis enim.
                </Text>
                <div className="flex w-full fill-white ">
                    <div className="flex items-center justify-center px-3.5 py-0.5 border-r border-white">
                        <svg width="24" height="24" viewBox="0 0 24 24"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4z" /></svg>
                    </div>
                    <div className="flex items-center justify-center px-3.5 py-0.5 border-r border-white">
                        <svg width="20" height="20" viewBox="0 0 20 20">
                            <path d="M10 0C12.717 0 13.056 0.00999994 14.122 0.0599999C15.187 0.11 15.912 0.277 16.55 0.525C17.21 0.779 17.766 1.123 18.322 1.678C18.8305 2.1779 19.224 2.78259 19.475 3.45C19.722 4.087 19.89 4.813 19.94 5.878C19.987 6.944 20 7.283 20 10C20 12.717 19.99 13.056 19.94 14.122C19.89 15.187 19.722 15.912 19.475 16.55C19.2247 17.2178 18.8311 17.8226 18.322 18.322C17.822 18.8303 17.2173 19.2238 16.55 19.475C15.913 19.722 15.187 19.89 14.122 19.94C13.056 19.987 12.717 20 10 20C7.283 20 6.944 19.99 5.878 19.94C4.813 19.89 4.088 19.722 3.45 19.475C2.78233 19.2245 2.17753 18.8309 1.678 18.322C1.16941 17.8222 0.775931 17.2175 0.525 16.55C0.277 15.913 0.11 15.187 0.0599999 14.122C0.0129999 13.056 0 12.717 0 10C0 7.283 0.00999994 6.944 0.0599999 5.878C0.11 4.812 0.277 4.088 0.525 3.45C0.775236 2.78218 1.1688 2.17732 1.678 1.678C2.17767 1.16923 2.78243 0.775729 3.45 0.525C4.088 0.277 4.812 0.11 5.878 0.0599999C6.944 0.0129999 7.283 0 10 0ZM10 5C8.67392 5 7.40215 5.52678 6.46447 6.46447C5.52678 7.40215 5 8.67392 5 10C5 11.3261 5.52678 12.5979 6.46447 13.5355C7.40215 14.4732 8.67392 15 10 15C11.3261 15 12.5979 14.4732 13.5355 13.5355C14.4732 12.5979 15 11.3261 15 10C15 8.67392 14.4732 7.40215 13.5355 6.46447C12.5979 5.52678 11.3261 5 10 5ZM16.5 4.75C16.5 4.41848 16.3683 4.10054 16.1339 3.86612C15.8995 3.6317 15.5815 3.5 15.25 3.5C14.9185 3.5 14.6005 3.6317 14.3661 3.86612C14.1317 4.10054 14 4.41848 14 4.75C14 5.08152 14.1317 5.39946 14.3661 5.63388C14.6005 5.8683 14.9185 6 15.25 6C15.5815 6 15.8995 5.8683 16.1339 5.63388C16.3683 5.39946 16.5 5.08152 16.5 4.75ZM10 7C10.7956 7 11.5587 7.31607 12.1213 7.87868C12.6839 8.44129 13 9.20435 13 10C13 10.7956 12.6839 11.5587 12.1213 12.1213C11.5587 12.6839 10.7956 13 10 13C9.20435 13 8.44129 12.6839 7.87868 12.1213C7.31607 11.5587 7 10.7956 7 10C7 9.20435 7.31607 8.44129 7.87868 7.87868C8.44129 7.31607 9.20435 7 10 7Z" />
                        </svg>
                    </div>
                    <div className="flex items-center justify-center px-3.5 py-0.5 border-r border-white">
                        <svg width="21" height="17" viewBox="0 0 21 17">
                            <path d="M20.383 1.96745C19.6196 2.30514 18.81 2.52692 17.981 2.62545C18.8547 2.10288 19.5087 1.28046 19.821 0.31145C19.001 0.79945 18.102 1.14145 17.165 1.32645C16.5356 0.653029 15.7014 0.206413 14.792 0.0560348C13.8825 -0.0943437 12.9489 0.0599411 12.1363 0.494903C11.3236 0.929865 10.6774 1.62113 10.2981 2.46124C9.91884 3.30135 9.82775 4.24323 10.039 5.14045C8.37611 5.0571 6.74933 4.62497 5.26429 3.87211C3.77924 3.11925 2.46913 2.0625 1.419 0.77045C1.04729 1.4089 0.851955 2.13468 0.853 2.87345C0.853 4.32345 1.591 5.60445 2.713 6.35445C2.04901 6.33355 1.39963 6.15423 0.819 5.83145V5.88345C0.8192 6.84915 1.15337 7.78507 1.76485 8.53251C2.37633 9.27995 3.22748 9.79293 4.174 9.98445C3.55761 10.1515 2.91131 10.1761 2.284 10.0564C2.55087 10.8877 3.07101 11.6146 3.77159 12.1356C4.47218 12.6565 5.31813 12.9452 6.191 12.9614C5.32348 13.6428 4.33018 14.1464 3.26788 14.4436C2.20558 14.7408 1.09513 14.8257 0 14.6934C1.9117 15.9229 4.1371 16.5756 6.41 16.5734C14.103 16.5734 18.31 10.2005 18.31 4.67345C18.31 4.49345 18.305 4.31145 18.297 4.13345C19.1159 3.54162 19.8226 2.80847 20.384 1.96845L20.383 1.96745Z" />
                        </svg>
                    </div>
                    <div className="flex items-center justify-center px-3.5 py-0.5 left-1/2 m-1/2">
                        <svg width="20" height="16" viewBox="0 0 20 16">
                            <path d="M19.543 2.498C20 4.28 20 8 20 8C20 8 20 11.72 19.543 13.502C19.289 14.487 18.546 15.262 17.605 15.524C15.896 16 10 16 10 16C10 16 4.107 16 2.395 15.524C1.45 15.258 0.708 14.484 0.457 13.502C2.98023e-08 11.72 0 8 0 8C0 8 2.98023e-08 4.28 0.457 2.498C0.711 1.513 1.454 0.738 2.395 0.476C4.107 -1.78814e-07 10 0 10 0C10 0 15.896 -1.78814e-07 17.605 0.476C18.55 0.742 19.292 1.516 19.543 2.498ZM8 11.5L14 8L8 4.5V11.5Z" />
                        </svg>
                    </div>
                </div>
            </header>
            <article className="p-2 w-full gap-5 flex flex-col">
                <Text cap="uppercase" size="h5" alighn="text-left" line_height="h5" color="white" tag="h5">
                    Quick Link
                </Text>
                <ul className='flex flex-col gap-3.5'>
                    {
                        links.map((l, i) => (
                            <li key={i}><a href="#"><Text color='white' size='h7' line_height='h7' tag='p'>{l}</Text></a></li>
                        ))
                    }
                </ul>
            </article>
            <article className=' flex flex-col gap-5 w-full'>
                <Text cap="uppercase" size="h5" alighn="text-left" line_height="h5" color="white" tag="h5">
                    news letter
                </Text>
                <Text cap="normal-case" size="h7" alighn="text-left" line_height="h7" color="white" tag="p">
                    Subscribe our newsletter to get our latest
                    update & news
                </Text>
                <Input placeholder='Your email address' type='email' />
            </article>
            <div className='border-t py-2.5 border-white w-full'>
                <div className='flex'>
                    <img src="../../public/icons/copyright-line.svg" alt="" />
                    <Text cap="normal-case" size="h8" alighn="text-center" line_height="normal" color="white" tag="p">
                        Copyright 2021 .Ojjomedia. All Right Reserved.
                    </Text>
                </div>
            </div>
        </footer>
    )
}
