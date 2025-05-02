import {UserContext} from "@/contexts/Auth.context.tsx";
import {useContext} from "react";
import {Link} from "react-router-dom";
import WelcomeSplash from "../../assets/images/WelcomeSplash_Quality85_Effort4.avif";

export function WelcomeCard() {
    const {user} = useContext(UserContext);

    return (
        <div style={{backgroundImage: `url(${WelcomeSplash})`}}
             className="bg-cover bg-center text-white py-4 w-100 rounded-2xl flex flex-col items-start pl-8 min-h-48 min-w-98">
            <h2>
                %%Welcome
            </h2>
            <p className="font-light">
                %%Nice to see you again, {user?.firstname} {user?.lastname}!
            </p>
            <Link
                to="./personalize"
                className="mt-auto underline pb-4"
            >
                %%Personalize dashboard →
            </Link>
        </div>
    );
}