import { Check } from "lucide-react"
import Text from "../ui-kit/text"

interface props {
    title: string
    description: string
}


export default function AboutCard(props: props) {
    return (
        <article className="w-full justify-between gap-2.5 bg-white shadow-md p-2.5 rounded-xl flex">
            <Check className="w-fit h-fit bg-Royal-blue text-white rounded-full p-1" size={15}/>
            <div className="flex flex-col w-full">
                <Text tag="h6" size="h6" line_height="h6" color="Royal-blue">
                    {props.title}
                </Text>
                <Text tag="p" size="h7" line_height="h7" color="Gray">
                    {props.description}
                </Text>
            </div>
        </article>
    )
}
