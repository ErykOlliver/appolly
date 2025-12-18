import { useState } from "react";
import Text from "../ui-kit/text";

const costumers = [
    { avatar: "../../public/images/Profile-Image.webp", name: "Ann Lubin", function: "CO-FUNDER", feedback: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae. Est tellus vitae, nullam lobortis enim." },
    { avatar: "../../public/images/Profile-Image.webp", name: "Ann Lubin", function: "CO-FUNDER", feedback: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae. Est tellus vitae, nullam lobortis enim." },
    { avatar: "../../public/images/Profile-Image.webp", name: "Ann Lubin", function: "CO-FUNDER", feedback: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae. Est tellus vitae, nullam lobortis enim." },
    { avatar: "../../public/images/Profile-Image.webp", name: "Ann Lubin", function: "CO-FUNDER", feedback: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae. Est tellus vitae, nullam lobortis enim." },
    { avatar: "../../public/images/Profile-Image.webp", name: "Ann Lubin", function: "CO-FUNDER", feedback: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae. Est tellus vitae, nullam lobortis enim." },
]

export default function CostumersSection() {
    const [currentFeedback, setCurrentFeedback] = useState(0);
    return (
        <section className="flex flex-col justify-start pt-10 pb-10 gap-5 items-center w-full h-fit bg-white bg-cover bg-center bg-no-repeat px-6" style={{ backgroundImage: "url('../public/images/Rectangle-14-_1_.webp')" }}>
            <header className="flex flex-col justify-start items-center gap-5">
                <Text cap="uppercase" size="h5" alighn="text-center" line_height="h5" color="white" tag="h5">
                    Our Happy Customers
                </Text>
                <Text size="h7" line_height="h7" alighn="text-center" color="white" tag="h6">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae.
                </Text>
            </header>
            <article className="flex flex-col justify-center items-center gap-5 w-full max-h-full">
                <article className=" w-full flex gap-1 overflow-x-hidden h-full flex-nowrap p-1.5 snap-mandatory snap-x">
                    {
                        costumers.map((c, i) => (
                            <div key={i} className={`bg-white w-[300px] h-full transition-all ${currentFeedback === i ? 'shadow-sm shadow-black' : 'shadow-none'} duration-500 ease-out snap-center rounded-md shrink-0 flex flex-col p-2 justify-center items-center`} style={{ transform: `translateX(-${currentFeedback * 100}%)` }}>
                                <img src={c.avatar} alt="" className="w-[50px] h-auto" />
                                <div className="flex flex-col w-full h-fit mt-2.5">
                                    <Text color="Black" size="h5" tag="h5" alighn="text-center" line_height="h5" cap="uppercase">{c.name}</Text>
                                    <Text color="Black" size="h7" tag="p" alighn="text-center" line_height="h7" cap="uppercase">{c.function}</Text>
                                    <Text color="Gray" size="h7" tag="p" alighn="text-center" line_height="h7" cap="normal-case">{c.feedback}</Text>
                                </div>
                            </div>
                        ))
                    }
                </article>
                <article className="flex gap-1.5 w-full justify-center items-center py-1.5">
                    {
                        costumers.map((_, i) => (
                            <button onClick={() => setCurrentFeedback(i)} key={i} className={`size-4 rounded-full bg-Royal-blue ${currentFeedback === i ? "ring ring-offset-2" : "ring-0 ring-offset-0"} ring-white`}></button>
                        ))
                    }
                </article>
            </article>
        </section>
    )
}