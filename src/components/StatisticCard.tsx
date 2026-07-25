interface Props {
    title:  string;
    value:  number;
    color:  string;
}

export default function StatisticCard({ title, value, color, }: Props) {
    return (
        <div className=
            {`${color} rounded-2xl p-8 text-white shadow-xl
            hover:scale-105 transition duration-300 hover:-translate-y-2`}
        >
            <h3 className="text-lg font-semibold">
                { title }
            </h3>
            <p className="text-5xl font-black mt-6">
                { value}
            </p>
        </div>
    );
}