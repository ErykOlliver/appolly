type buttons = "solid" | "outlined" | "ghost"
type caps = "uppercase" | "lowercase" | "normal-case"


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

const colors = {
    "Royal-blue": "Royal-blue",
    "Gray": "Gray",
    "Black": "Black",
    "white": "white"
}

type colors = keyof typeof colors
type sizes = keyof typeof sizes

interface props {
    button_type: buttons
    bcolor?: colors
    tcolor?: colors
    size: sizes
    cap?: caps
    children?: React.ReactNode
}

export default function Button(props: props) {
    const render = () => {
        switch (props.button_type) {
            case "solid": return (
                <button className={`font-josefin text-xs uppercase hover:cursor-pointer p-2.5 rounded-sm ${sizes[props.size]} bg-${props.bcolor} text-${props.tcolor}`}>{props.children}</button>
            )
            case "outlined": return (
                <a className={`font-josefin hover:cursor-pointer ${props.cap} ${sizes[props.size]} text-${props.tcolor} underline`}>{props.children}</a>

            )
            case "ghost": return (
                <a className={`font-josefin hover:cursor-pointer ${props.cap} ${sizes[props.size]} text-${props.tcolor}`}>{props.children}</a>
            )
        }
    }

    return render()
}
