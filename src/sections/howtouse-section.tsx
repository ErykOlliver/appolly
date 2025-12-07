import Text from "../ui-kit/text";

export default function HowToUseSection() {
    return (
        <section className="flex flex-col relative justify-start pt-20 pb-25 gap-15 items-center w-full max-h-screen bg-Royal-blue px-6">
            <header className="flex flex-col justify-start items-center gap-5">
                <Text cap="uppercase" size="h5" alighn="text-center" line_height="h5" color="white" tag="h5">
                    how to use the app perfectly
                </Text>
                <Text size="h7" line_height="h7" alighn="text-center" color="white" tag="p">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae.
                </Text>
            </header>
            <div className="w-full h-auto absolute -bottom-2 translate-y-1/2 left-1/2 -translate-x-1/2 z-10 overflow-hidden">
                <video src="" poster="../../public/images/Image.png" className="w-full h-auto object-cover"></video>
            </div>
        </section>
    )
}
