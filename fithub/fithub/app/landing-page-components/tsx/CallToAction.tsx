"use client";
import { useState } from "react";
import { joinWaitlist } from "@/app/actions/waitlist";

export default function CallToAction() {
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [message, setMessage] = useState("");

    async function handleSubmit() {
        if (!email) return;
        setStatus("loading");
        const result = await joinWaitlist(email);
        setStatus(result.success ? "success" : "error");
        setMessage(result.message);
    }

    return (
        <div className="cta">
            <div className="cta__text">Be among the first.</div>
            <div className="cta__subtext">Join the waitlist and get notified the moment FITHUB launches</div>

            {status === "success" ? (
                <div className="cta__success">{message}</div>
            ) : (
                <>
                    <div className="cta__notify">
                        <input
                            className="cta__notify__input"
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                            disabled={status === "loading"}
                        />
                        <div
                            className={`cta__button${status === "loading" ? " cta__button--loading" : ""}`}
                            onClick={handleSubmit}
                        >
                            {status === "loading" ? "..." : "Join Waitlist"}
                        </div>
                    </div>
                    {status === "error" && (
                        <div className="cta__feedback cta__feedback--error">{message}</div>
                    )}
                </>
            )}
        </div>
    );
}
