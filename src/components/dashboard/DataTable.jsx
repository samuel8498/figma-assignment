export default function DataTable() {

  const users = [
    {
      id: 1,
      name: "Samuel",
      email: "samuel@gmail.com",
      role: "Admin",
    },

    {
      id: 2,
      name: "John",
      email: "john@gmail.com",
      role: "Editor",
    },

    {
      id: 3,
      name: "David",
      email: "david@gmail.com",
      role: "User",
    },

    {
      id: 4,
      name: "Sophia",
      email: "sophia@gmail.com",
      role: "Manager",
    },
  ];

  return (

    <div className="bg-white p-6 rounded-xl shadow-sm mt-8 overflow-x-auto">

      <h2 className="text-xl font-semibold mb-5">
        Users Table
      </h2>

      <table className="w-full">

        <thead>

          <tr className="border-b">

            <th className="text-left py-3">ID</th>
            <th className="text-left py-3">Name</th>
            <th className="text-left py-3">Email</th>
            <th className="text-left py-3">Role</th>

          </tr>

        </thead>

        <tbody>

          {users.map((user) => (

            <tr
              key={user.id}
              className="border-b hover:bg-gray-50"
            >

              <td className="py-3">
                {user.id}
              </td>

              <td className="py-3">
                {user.name}
              </td>

              <td className="py-3">
                {user.email}
              </td>

              <td className="py-3">
                {user.role}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}