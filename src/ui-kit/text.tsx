type tags = "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span" | "caption"
type caps = "uppercase" | "lowercase" | "normal-case"
type aligns = "text-left" | "text-center" | "text-right"

const sizes = {
    h1: "text-h1",
    h2: "text-h2",
    h3: "text-h3",
    h4: "text-h4",
    h5: "text-h5",
    h6: "text-h6",
    h7: "text-h7",
    h8: "text-h8"
}

const lheights = {
    h2: "leading-h2",
    h3: "leading-h3",
    h4: "leading-h4",
    h5: "leading-h5",
    h6: "leading-h6",
    h7: "leading-h7",
    normal: "leading-normal"
}

const colors = {
    "Royal-blue": "text-Royal-blue",
    "Gray": "text-Gray",
    "Black": "text-Black",
    "white": "text-white"
}

type sizes = keyof typeof sizes
type lheights = keyof typeof lheights
type colors = keyof typeof colors

type props = {
    size: sizes
    tag: tags
    line_height: lheights
    color: colors
    cap?: caps
    alighn?: aligns
    children: React.ReactNode
}

export default function Text(props: props) {
    return <props.tag className={`w-full font-josefin ${props.alighn} ${props.cap} ${sizes[props.size]} ${lheights[props.line_height]} ${colors[props.color]} `}>{props.children}</props.tag>
}
