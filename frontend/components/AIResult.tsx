type Props = {
  result: any;
};

export default function AIResult({ result }: Props) {

  return (

    <div className="bg-white rounded-2xl shadow-lg mt-10 p-8">

      <h2 className="text-3xl font-bold mb-8">
        🤖 AI Analysis
      </h2>

      <div className="grid md:grid-cols-2 gap-6">

        <Card
          title="📂 Category"
          value={result.category}
        />

        <Card
          title="🚨 Urgency"
          value={result.urgency}
        />

        <Card
          title="👥 Affected Population"
          value={result.affected_population}
        />

        <Card
          title="⭐ Priority Score"
          value={`${result.priority_score}/100`}
        />

      </div>

      <div className="bg-blue-50 rounded-xl p-6 mt-8">

        <h3 className="text-xl font-bold mb-3">
          💡 AI Recommendation
        </h3>

        <p>
          {result.recommendation}
        </p>

      </div>

    </div>

  );

}

function Card({
  title,
  value,
}: {
  title: string;
  value: any;
}) {

  return (

    <div className="bg-gray-100 rounded-xl p-5">

      <h3 className="font-bold mb-2">
        {title}
      </h3>

      <p className="text-lg">
        {value}
      </p>

    </div>

  );

}