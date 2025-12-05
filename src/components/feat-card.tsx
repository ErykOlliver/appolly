import { Check } from "lucide-react"
import Text from "../ui-kit/text"

interface props {
    icon: string
    title: string
    description: string
}


export default function FeatCard(props: props) {
    return (
        <article className="w-full justify-between flex-col items-center gap-3.5 p-2.5 rounded-xl flex">
            <img src={props.icon} alt="" />
            <Text tag="h6" size="h6" line_height="h6" color="white" alighn="text-center">
                {props.title}
            </Text>
            <Text tag="p" size="h7" line_height="h7" color="white" alighn="text-center">
                {props.description}
            </Text>
        </article>
    )
}
