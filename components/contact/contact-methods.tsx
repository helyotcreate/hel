export default function ContactMethods() {
  const methods = [
    { title: "Sales", desc: "Pricing, quotes, demos", href: "#contact-form" },
    { title: "Support", desc: "Customer & technical support", href: "/support" },
    { title: "Partnerships", desc: "Integration & partnerships", href: "/partnerships" },
    { title: "Careers", desc: "Open positions & internships", href: "/careers" },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-4">
      {methods.map((m) => (
        <a
          key={m.title}
          href={m.href}
          className="p-6 border rounded-lg hover:shadow transition bg-white"
        >
          <h4 className="font-semibold text-gray-900">{m.title}</h4>
          <p className="text-sm text-gray-600 mt-1">{m.desc}</p>
        </a>
      ))}
    </div>
  );
}
