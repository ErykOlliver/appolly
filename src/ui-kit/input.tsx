
interface props {
    placeholder: string
    type: 'text' | 'password' | 'email'
}

export default function Input(props: props) {
    return (
        <div className="w-full bg-white p-1.5 justify-center rounded-sm items-center flex">
            <input type={props.type} placeholder={props.placeholder} className=" focus:outline-0 w-full h-full text-Gray font-josefin text-h7 leading-h7" />
            <button className="bg-Royal-blue p-3 rounded-sm">
                <img src="../../public/icons/send-plane-2-fill.svg" alt="" />
            </button>
        </div>
    )
}
