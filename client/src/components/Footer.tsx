import { TextRoll } from "./ui/text-roll"

export default function Footer (){
    return (
        <div className="grid grid-cols-[1fr_auto_1fr] items-center w-full text-neutral-600 px-4 pb-4">
            <p className="text-neutral-700 justify-self-start">v1.0</p>

            <span className="text-center">
                Developed by -{" "}
                <a href="https://lautarobleiz.vercel.app" target="_blank" className="text-pink-800 hover:text-rose-900">
                    <TextRoll transition={{ ease: "easeIn", repeat: Infinity, repeatDelay: 5 }}>
                        Lautaro Francisco Bleiz
                    </TextRoll>{" "}
                    ©
                </a>
            </span>

            <div />
        </div>
    )
}