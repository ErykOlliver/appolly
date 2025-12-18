import Button from "../ui-kit/button"
import Text from "../ui-kit/text"

interface props {
    banner: string
    title: string
    description: string
}


export default function BlogCard(props: props) {
    return (
        <article className=" w-full rounded-xl shadow border-2 border-white">
            <div className="w-full h-auto rounded-xl">
                <img src={props.banner} alt="" className="w-full rounded-t-xl h-full object-cover object-center" />
            </div>
            <div className="px-2.5 py-2 w-full flex flex-col gap-2.5">
                <Text color="Black" cap="uppercase" size="h6" line_height="h6" alighn="text-left" tag="h6" >{props.title}</Text>
                <Text color="Gray" size="h7" line_height="h7" alighn="text-left" tag="p" >{props.description}</Text>
                <Button size="h6" tcolor="Royal-blue" button_type="outlined">READ MORE</Button>
            </div>
        </article>
    )
}
