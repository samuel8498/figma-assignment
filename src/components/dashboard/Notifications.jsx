export default function Notifications() {

  const notifications = [
    "New user registered",
    "Revenue increased by 18%",
    "Server updated successfully",
  ];

  return (

    <div className="bg-white dark:bg-slate-800 dark:text-white p-6 rounded-xl shadow-sm mt-8">

      <h2 className="text-xl font-semibold mb-4">
        Notifications
      </h2>

      <ul className="space-y-3">

        {notifications.map((item, index) => (

          <li
            key={index}
            className="p-3 bg-gray-100 dark:bg-slate-700 rounded-lg"
          >

            {item}

          </li>

        ))}

      </ul>

    </div>
  );
}