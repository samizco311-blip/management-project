
import { useState } from "react";
import LandingPage from './features/landing/landingpage.jsx'
import Loginform from "./features/auth/loginform";
import DashboardLayout from "./features/dashboard/dashboard layout";
import { userbd } from "./data/mocklogin";

export default function App(){
    const [currentRoute, setCurrentRoute] = useState("landing");
    const [user, setUser] = useState(null)

    const handleLogin = (u, p)=>{
        const foundUser = userbd.find(uk => uk.username === u && uk.password === p,);

        if (foundUser){
            setUser(foundUser);

            setCurrentRoute("dashboard");
            return true;
        } else {
            return false
        }
    };

    switch (currentRoute) {
        case "landing":
            return <LandingPage onNavigateLogin={() => setCurrentRoute("login")}/>;
        case "login":
            return (
                <Loginform onLogin={handleLogin}
                onBack={() => setCurrentRoute("landing")}
                />
            );
            case "dashboard":
                if(!user) {
                    setCurrentRoute("login")
                    return null;
                }
                return <DashboardLayout user={user} onlogout={null} />;
            default: 
            return <LandingPage onNavigateLogin={() => setCurrentRoute("login")}/>
    }
}
