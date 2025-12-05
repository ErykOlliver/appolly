import AboutCard from "../components/about-card"
import Text from "../ui-kit/text"

export default function AboutSection() {
    return (
        <section className="flex flex-col justify-start pt-30 pb-20 gap-15 items-center w-full min-h-screen bg-white px-6">
            <header className="flex flex-col justify-start items-center gap-5">
                <Text cap="uppercase" size="h5" alighn="text-center" line_height="h5" color="Black" tag="h5">
                    About Our App
                </Text>
                <Text size="h7" line_height="h7" alighn="text-center" color="Gray" tag="h6">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae.
                </Text>
            </header>
            <div className="relative">
                <img className="w-64 mx-auto h-auto relative z-10" src="../../public/images/android-smartphone-free-mockup 1.webp" alt="" />
                <img className="w-full mx-auto h-auto absolute -bottom-10 " src="../../public/images/Ellipse-4.webp" alt="" />
            </div>
            <div className="flex flex-col gap-5">
                <AboutCard title="Creative design" description="Lorem ipsum dolor sit amet, consectetur adipiscing elit." />
                <AboutCard title="Creative design" description="Lorem ipsum dolor sit amet, consectetur adipiscing elit." />
                <AboutCard title="Creative design" description="Lorem ipsum dolor sit amet, consectetur adipiscing elit." />
            </div>
        </section>
    )
}
