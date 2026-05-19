type Stat = {
    id: number;
    main: string;
    subtext: string;
};

const statistics: Stat[] = [
    {
        id: 0,
        main: "34+",
        subtext: "EXERCISES"
    },
    {
        id: 1,
        main: "AI",
        subtext: "INSIGHTS"
    },
    {
        id: 2,
        main: "many",
        subtext: "WORKOUTS"
    }
]



const Statistic: React.FC<{ statistic: Stat }> = ({ statistic }) => (
    <div className="stats-box__stat">
        <div className="stats-box__stat__main">{statistic.main}</div>
        <div className="stats-box__stat__subtext">{statistic.subtext}</div>
    </div>
);

const StatisticsBox: React.FC = () => {
    return (
        <div className="stats-box">
            {statistics.map((e) => (
                <Statistic statistic={e} key={e.id} />
            ))}
        </div>
    )
}

export default StatisticsBox;