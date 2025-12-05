import FeatCard from "../components/feat-card";
import Text from "../ui-kit/text";

export default function FeaturesSection() {
    return (
        <section className="flex flex-col justify-start pt-30 pb-20 gap-15 items-center w-full min-h-screen bg-white bg-cover bg-center bg-no-repeat px-6" style={{ backgroundImage: "url('../public/images/Rectangle-14-_1_.webp')" }}>
            <header className="flex flex-col justify-start items-center gap-5">
                <Text cap="uppercase" size="h5" alighn="text-center" line_height="h5" color="white" tag="h5">
                    App features
                </Text>
                <Text size="h7" line_height="h7" alighn="text-center" color="white" tag="h6">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae.
                </Text>
            </header>
            <article className="flex flex-col justify-center items-center gap-5">
                <div className="flex flex-col gap-3.5 justify-center items-center">
                    <FeatCard icon="public/icons/comment.svg" title="Full free chat" description="Lorem ipsum dolor sit amet, consectetur adipiscing elit." />
                    <FeatCard icon="public/icons/browser.svg" title="Full free chat" description="Lorem ipsum dolor sit amet, consectetur adipiscing elit." />
                    <FeatCard icon="public/icons/vector.svg" title="Full free chat" description="Lorem ipsum dolor sit amet, consectetur adipiscing elit." />
                </div>
                <img className="w-64 h-auto" src="../../public/images/App.webp" alt="" />
                <div className="flex flex-col gap-3.5 justify-center items-center">
                    <FeatCard icon="public/icons/cell-phone.svg" title="Full free chat" description="Lorem ipsum dolor sit amet, consectetur adipiscing elit." />
                    <FeatCard icon="public/icons/eye-scanner 1.svg" title="Full free chat" description="Lorem ipsum dolor sit amet, consectetur adipiscing elit." />
                    <FeatCard icon="public/icons/male-telemarketer.svg" title="Full free chat" description="Lorem ipsum dolor sit amet, consectetur adipiscing elit." />
                </div>
            </article>
        </section>
    )
}
