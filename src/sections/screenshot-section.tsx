import { useState } from "react";
import Text from "../ui-kit/text";

const screenshots = [
    { src: "../../public/images/000.webp", alt: "Screenshot 1" },
    { src: "../../public/images/001.webp", alt: "Screenshot 1" },
    { src: "../../public/images/003.webp", alt: "Screenshot 1" },
    { src: "../../public/images/004.webp", alt: "Screenshot 1" },
];

export default function ScreenshotSection() {
    const [currentScreenshot, setCurrentScreenshot] = useState(0);
    return (
        <section className="flex flex-col justify-start pt-30 pb-20 gap-15 items-center w-full min-h-screen bg-white px-6">
            <header className="flex flex-col justify-start items-center gap-5">
                <Text cap="uppercase" size="h5" alighn="text-center" line_height="h5" color="Black" tag="h5">
                    Checkout Our
                    App Interface Look
                </Text>
                <Text size="h7" line_height="h7" alighn="text-center" color="Gray" tag="h6">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae.
                </Text>
            </header>

            <article className="flex flex-col w-full justify-center items-center">
                <div className="flex overflow-x-auto w-full items-center justify-start snap-x snap-mandatory mx-5 gap-0">
                    <div
                        className="flex mx-10 transition-transform duration-500 ease-out"
                        style={{ transform: `translateX(-${currentScreenshot * 100}%)` }}
                    >
                        {screenshots.map((s, i) => (
                            <img key={i} className="snap-center shrink-0" src={s.src} />
                        ))}
                    </div>

                </div>
                <div className="w-full flex justify-center items-center p-0.5 gap-4.5">
                    {
                        screenshots.map((_, index) => (
                            <button key={index} onClick={() => setCurrentScreenshot(index)} className={`bg-Royal-blue size-5 rounded-full ${index === currentScreenshot ? 'ring ring-offset-2' : 'ring-0 ring-offset-0'} ring-Royal-blue`}></button>
                        ))
                    }
                </div>
            </article>

        </section>
    )
}
