import Text from "../ui-kit/text";

export default function HeroSection() {
    return (
        <section className="flex flex-col justify-center pt-60 pb-20 gap-15 items-center w-full min-h-screen bg-cover bg-center bg-no-repeat px-6" style={{ backgroundImage: "url('../public/images/Rectangle-14-_1_.webp')" }}>
            <div className="relative w-fit">
                <div className="w-full h-85 border-8 absolute -top-4 left-3 border-purple-300/30"></div>
                <article className="w-[99%] h-auto bg-white p-6 relative right-0 z-10 flex flex-col gap-2.5">
                    <header className="">
                        <Text cap="uppercase" size="h5" line_height="h5" color="Royal-blue" tag="h5">A Great App Makes Your Life Better</Text>
                    </header>
                    <Text size="h7" line_height="h7" color="Gray" tag="h6">
                        Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.
                    </Text>

                    <Text cap="uppercase" size="h6" line_height="h6" color="Black" tag="h6">
                        Download App Now
                    </Text>
                    <div className="flex gap-2">
                        <img className="w-24 h-auto" src="../../public/images/toppng-1.webp" alt="" />
                        <img className="w-24 h-auto" src="../../public/images/PngItem_1144050-2.webp" alt="" />
                    </div>
                </article>
            </div>
            <img src="../../public/images/Free Ui View Mobile App Mockup 1.webp" alt="" />
        </section>
    )
}
