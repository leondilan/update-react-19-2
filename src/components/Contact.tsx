import React, {useState} from "react";

export default function Contact() {

    const [form, setForm] = useState({
        name: "",
        bio: ""
    });

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        alert(`Name: ${form.name}\nBio: ${form.bio}`);
    }

    return (
        <main className="container mx-auto py-5">
            <div>
                <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
                <form onSubmit={handleSubmit}>
                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Name</legend>
                        <input
                            value={form.name}
                            onChange={(e) => setForm({...form, name: e.target.value})}
                            type="text" className="input" required={true} />
                    </fieldset>
                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Your bio</legend>
                        <textarea
                            value={form.bio}
                            onChange={(e) => setForm({...form, bio: e.target.value})}
                            className="textarea h-24" required={true}></textarea>
                    </fieldset>
                    <button className="btn btn-neutral" type="submit">Submit</button>
                </form>
            </div>
        </main>
    )
}
