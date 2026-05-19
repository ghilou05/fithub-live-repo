"use client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBolt } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import { joinWaitlist } from "@/app/actions/waitlist";

export default function HeroBanner() {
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
        <div className="hero-banner">
            <div className="hero-banner__pin">
                <FontAwesomeIcon icon={faBolt} style={{color: "#ccff00"}} className="hero-banner__pin__bolt" />
                <p>Coming Soon</p>
            </div>
            <div className="hero-banner__heading">
                TRAIN SMARTER, <span className="hero-banner__heading__glow-progress">PROGRESS</span>{" "}
                <br /><span className="hero-banner__heading__glow-faster">FASTER</span>
            </div>
            <div className="hero-banner__sub">
                The elegantly designed fitness tracker that logs your workouts, analyzes your progress, and delivers AI-powered insights to help you reach your goals.
            </div>

            {status === "success" ? (
                <div className="hero-banner__success">{message}</div>
            ) : (
                <>
                    <div className="hero-banner__notify">
                        <input
                            className="hero-banner__notify__input"
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                            disabled={status === "loading"}
                        />
                        <div
                            className={`hero-banner__notify__button${status === "loading" ? " hero-banner__notify__button--loading" : ""}`}
                            onClick={handleSubmit}
                        >
                            {status === "loading" ? "..." : "Notify Me"}
                        </div>
                    </div>
                    {status === "error" && (
                        <div className="hero-banner__feedback hero-banner__feedback--error">{message}</div>
                    )}
                    <div className="hero-banner__hint">Be the first to know when we launch</div>
                </>
            )}
        </div>
    );
}
