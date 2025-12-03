import InformationHeader from "./InformationHeader";
import { AbstractIntlMessages } from "next-intl";

export default function Header({ messages }: { messages: AbstractIntlMessages }) {
    return (
        <header className="w-screen h-[69px] fixed top-0 left-0 right-0 z-50 bg-[#0C3C5D] text-white">
            <InformationHeader messages={messages}/>
        </header>
    );
}