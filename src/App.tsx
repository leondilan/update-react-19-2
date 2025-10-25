import Home from "./components/Home.tsx";
import About from "./components/About.tsx";
import Contact from "./components/Contact.tsx";
import {Activity, useState} from "react";

export default function App() {

    const [tab, setTab] = useState("home");

    return (
        <main className="container mx-auto py-5">
            <div role="tablist" className="tabs tabs-box">
                <a role="tab"
                   className={`tab ${tab==='home' && "tab-active"}`} onClick={()=>setTab('home')}>Home</a>
                <a role="tab"
                   className={`tab ${tab==='about' && "tab-active"}`} onClick={()=>setTab('about')}>About</a>
                <a role="tab"
                   className={`tab ${tab==='contact' && "tab-active"}`} onClick={()=>setTab('contact')}>Contact</a>
            </div>
            <div>
                <Activity mode={tab==='home' ? "visible" : "hidden"}>
                    <Home />
                </Activity>
                <Activity mode={tab==='about' ? "visible" : "hidden"}>
                    <About />
                </Activity>
                <Activity mode={tab==='contact' ? "visible" : "hidden"}>
                    <Contact />
                </Activity>
            </div>
            {/*<div>
                {tab==="home" && <Home />}
                {tab==="about" && <About />}
                {tab==="contact" && <Contact />}
            </div>*/}
        </main>
    )
}
