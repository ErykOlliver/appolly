import { useState } from "react";
import Text from "../ui-kit/text";

const screenshots = [
    { src: "../../public/images/000.webp", alt: "Screenshot 1" },
    { src: "../../public/images/001.webp", alt: "Screenshot 2" },
    { src: "../../public/images/003.webp", alt: "Screenshot 3" },
    { src: "../../public/images/004.webp", alt: "Screenshot 4" },
];

const cards = [
    { icon: '../../public/icons/download-2-fill.svg', amount: 59865, label: 'Download' },
    { icon: '../../public/icons/thumb-up-fill.svg', amount: 29852, label: 'Like' },
    { icon: '../../public/icons/star-fill.svg', amount: 1500, label: '5 star rating' },
]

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

            <article className="flex flex-col w-full justify-center items-center gap-2.5">
                <div className="flex overflow-x-hidden w-full items-center justify-start snap-x snap-mandatory mx-5 gap-0">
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
            <article className="w-full  h-auto bg-white  relative right-0 z-10 flex flex-col gap-2.5">
                <header className="mb-5">
                    <Text cap="uppercase" size="h5" line_height="h5" color="Black" tag="h5">
                        Download App <br /> Now
                    </Text>
                </header>
                <Text size="h7" line_height="h7" color="Gray" tag="h6">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae. Est tellus vitae, nullam lobortis enim.
                </Text>


                <div className="flex gap-2 my-10">
                    <img className="w-37 h-auto" src="../../public/images/toppng-1.webp" alt="" />
                    <img className="w-37 h-auto" src="../../public/images/PngItem_1144050-2.webp" alt="" />
                </div>
                <div className="grid grid-cols-3 gap-3 h-full w-full">
                    {
                        cards.map((card) => (
                            <div className="bg-Royal-blue w-full px-0.5  py-2.5 flex flex-col items-center justify-center rounded-md">
                                <img src={card.icon} alt={card.label} />
                                <Text color="white" size="h6" line_height="h6" alighn="text-center" tag="h6">{card.amount}</Text>
                                <Text color="white" size="h7" line_height="h7" alighn="text-center" tag="p">{card.label}</Text>
                            </div>
                        ))
                    }
                </div>
                <img src="../../public/images/Gravity-Scene-iPhone-12-Mockup 1.webp" className="mt-15" alt="" />
            </article>

        </section>
    )
}
