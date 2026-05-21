export default function Tabs({ activeTab, setActiveTab }) {

  const tabs = [
    "Overview",
    "Analytics",
    "Reports",
  ];

  return (

    <div className="flex gap-4 mb-6">

      {tabs.map((tab) => (

        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={`px-4 py-2 rounded-lg transition ${
            activeTab === tab
              ? "bg-blue-500 text-white"
              : "bg-white shadow-sm"
          }`}
        >

          {tab}

        </button>

      ))}

    </div>
  );
}