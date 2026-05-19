import React from 'react';

type Card = {
    id: number;
    title: string;
    desc: string;
    icon: string;
}

const cards: Card[] = [
    {
        id: 0,
        title: "Workout Logging",
        desc: "Log every set, rep and weight with precision. Build your complete training history.",
        icon: "placeholder"
    },
    {
        id: 1,
        title: "Progress Analytics",
        desc: "Visualize strength progression and volume trends across all muscle groups.",
        icon: "placeholder"
    },
    {
        id: 2,
        title: "AI Insights",
        desc: "Get personalized recommendations powered by AI analysis of your training data.",
        icon: "placeholder"
    },
    {
        id: 3,
        title: "Progress Photos",
        desc: "Document your physical transformation with date-stamped progress photos",
        icon: "placeholder"
    },
    {
        id: 4,
        title: "Strength Tracking",
        desc: "Monitor personal records and see your strength gains over time.",
        icon: "placeholder"
    },
    {
        id: 5,
        title: "Exercise Library",
        desc: "Access 34+ pre-loaded exercises or create your own custom movements",
        icon: "placeholder"
    }
]

const TextCard: React.FC<{ card: Card }> = ({ card }) => (
    <div className="text-cards__card">
        {/* <div className="text-cards__card__icon">{card.icon}</div> */}
        <div className="text-cards__card__title">{card.title}</div>
        <div className="text-cards__card__desc">{card.desc}</div>
    </div>
);

const TextCards: React.FC = () => {
    return (
        <section className="text-cards-wrapper">
            <div className="text-cards-container">
                <div className="text-cards__heading-text">
                    <div className="text-cards__heading-text__main">Everything you need to excel</div>
                    <div className="text-cards__heading-text__sub">A complete fitness tracking system designed with precision and elegance</div>
                </div>
                <div className="text-cards">
                    {cards.map((e) => (
                        <TextCard card={e} key={e.id} />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default TextCards;
