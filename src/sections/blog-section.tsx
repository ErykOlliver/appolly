import BlogCard from "../components/blog-card";
import Text from "../ui-kit/text";

export default function BlogSection() {
    return (
        <section className="flex flex-col relative justify-start pt-30 pb-35 gap-15 items-center w-full min-h-screen bg-white px-6">
            <header className="flex flex-col justify-start items-center gap-5">
                <Text cap="uppercase" size="h5" alighn="text-center" line_height="h5" color="Black" tag="h5">
                    Our recent blog
                </Text>
                <Text size="h7" line_height="h7" alighn="text-center" color="Gray" tag="h6">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae.
                </Text>
            </header>
            <article className="w-full flex flex-col gap-5">
                <BlogCard
                    banner="../../public/images/blog1.png"
                    title="The Snap Pixel: How It Works and How to Install "
                    description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae. Est tellus vitae, nullam lobortis enim."
                />
                <BlogCard
                    banner="../../public/images/blog.png"
                    title="Global Partner Solutions: A Partnership of Innova"
                    description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae. Est tellus vitae, nullam lobortis enim."
                />
                <BlogCard
                    banner="../../public/images/blog2.png"
                    title="2021: An opportunity for Snapchatters to start fre"
                    description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae. Est tellus vitae, nullam lobortis enim."
                />
            </article>
            <article className=" flex gap-2.5 border-2 border-white rounded-xl justify-center items-center flex-col shadow bg-white w-[90%] py-5 h-auto absolute -bottom-2 translate-y-1/2 left-1/2 -translate-x-1/2 z-10 overflow-hidden">
                <div className="justify-center items-center flex flex-col">
                    <div className="bg-Royal-blue size-10 rounded-full items-center flex justify-center">
                        <img src="../../public/icons/mail-fill.svg" alt="" />
                    </div>
                    <Text size="h6" line_height="h6" tag="h6" color="Black">info.design@gmail.com</Text>
                </div>
                <hr className="w-[40%] border-2" />
                <div className="justify-center items-center flex flex-col">
                    <div className="bg-Royal-blue size-10 rounded-full items-center flex justify-center">
                        <img src="../../public/icons/phone-fill.svg" alt="" />
                    </div>
                    <Text size="h6" line_height="h6" tag="h6" color="Black">+880 321 655 9985</Text>
                </div>
            </article>
        </section>
    )
}
