import { FaLocationDot, FaPhone } from "react-icons/fa6";
import { AbstractIntlMessages } from "next-intl";
import Link from "next/link";
import { LanguageToggle } from "../language-toggle";
import { ModeToggle } from "../mode-toggle";
import { CurrencyToggle } from "../currency-toggle";

export default function InformationHeader({ messages }: { messages: AbstractIntlMessages }) {
    return (
        <div className="container mx-auto flex items-center justify-between h-full">
           {/* location */}
           <Link href="https://maps.app.goo.gl/8BnKe6gUzf6EUeNm9" target="_blank" className="flex items-center gap-2">
            <FaLocationDot />
            <span>{(messages.Index as { location: string }).location}</span>
           </Link>
           {/* phone */}
           <Link href="tel:01126884803" target="_blank" className="flex items-center gap-2">
            <FaPhone />
            <span>{(messages.Index as { phone: string }).phone}</span>
           </Link>
           {/* Currency and language and theme selector */}
           <div className="flex items-center justify-end gap-2">
            {/* currency */}
            <CurrencyToggle />
            {/* language */}
            <LanguageToggle />
            {/* theme selector */}
            <ModeToggle />
           </div>
        </div>
    );
}