type buttons = "solid" | "outlined" | "ghost"



const colors = {
    "Royal-blue": "Royal-blue",
    "Gray": "Gray",
    "Black": "Black",
    "white": "white"
}

type colors = keyof typeof colors

interface props {
    button_type: buttons
    bcolor?: colors
    tcolor?: colors
    children?: React.ReactNode
}

export default function Button(props: props) {
    const render = () => {
        switch (props.button_type) {
            case "solid": return (
                <button className={`font-josefin text-xs uppercase p-2 rounded-sm bg-${props.bcolor} text-${props.tcolor}`}>{props.children}</button>
            )
            case "outlined": return (
                <a className={`font-josefin text-${props.tcolor} underline`}>{props.children}</a>

            )
            case "ghost": return (
                <a className={`font-josefin text-${props.tcolor}`}>{props.children}</a>
            )
        }
    }

    return render()
}
