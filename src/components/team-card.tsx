import Text from "../ui-kit/text";

interface props {
    name: string
    function: string
    description: string
    avatar: string
    socialMedia: {
        type: "twitter" | "instagram" | "facebook" | "youTube"
        url: string
    }[]
}

export default function TeamCard(props: props) {
    return (
        <article>
            <img src={props.avatar} alt="" />
            <div>
                <Text size="h4" line_height="h4" color="Black" tag="h4" cap="uppercase" alighn="text-center">{props.name}</Text>
                <Text size="h6" line_height="h6" color="Gray" tag="h6" cap="uppercase" alighn="text-center">{props.function}</Text>
                <Text size="h7" line_height="h7" color="Gray" tag="p" cap="normal-case" alighn="text-center">{props.description}</Text>
            </div>
            <div>
                <a href="" ><img src="../../public/icons/facebook-fill.svg" alt="" /></a>
            </div>
        </article>
    )
}
