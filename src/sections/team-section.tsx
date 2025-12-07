import TeamCard from "../components/team-card";
import Text from "../ui-kit/text";

export default function TeamSection() {
    return (
        <section className="flex flex-col relative justify-start pt-30 pb-35 gap-10 items-center w-full max-h-screen bg-white px-6">
            <header className="flex flex-col justify-start items-center gap-5">
                <Text cap="uppercase" size="h5" alighn="text-center" line_height="h5" color="Black" tag="h5">
                    Our reative team
                </Text>
                <Text size="h7" line_height="h7" alighn="text-center" color="Gray" tag="p">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae.
                </Text>
            </header>
            <article className="p-2 w-full gap-5 flex flex-col">
                <TeamCard
                    avatar="../../public/images/Group 1525.webp"
                    name="Carla Press"
                    function="App Developer"
                    description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae. Est tellus vitae."
                    socialMedia={[{ type: "youTube", url: "" }]}
                />
                <TeamCard
                    avatar="../../public/images/Group 1526.webp"
                    name="Craig Gouse"
                    function="UI/UX Designer"
                    description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae. Est tellus vitae."
                    socialMedia={[{ type: "youTube", url: "" }]}
                />
                <TeamCard
                    avatar="../../public/images/Group 1527.webp"
                    name="Jocelyn Septimus"
                    function="Website developer"
                    description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae. Est tellus vitae."
                    socialMedia={[{ type: "youTube", url: "" }]}
                />

            </article>
        </section>
    )
}
