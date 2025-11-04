const offices = [
  { city: "Bucharest", country: "Romania", type: "HQ" },
  { city: "Shenzhen", country: "China", type: "Fulfillment Center" },
  { city: "New York", country: "USA", type: "Sales Office" },
];

export default function Offices() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {offices.map((o) => (
        <div key={o.city} className="p-6 border rounded-lg bg-white">
          <h4 className="font-semibold text-gray-900">{o.city}</h4>
          <p className="text-gray-600 text-sm">{o.country}</p>
          <p className="text-indigo-600 text-sm mt-1">{o.type}</p>
        </div>
      ))}
    </div>
  );
}
