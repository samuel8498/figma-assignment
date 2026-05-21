export default function ProfileCard() {

  return (

    <div className="bg-white p-6 rounded-xl shadow-sm mt-8 flex items-center gap-4">

      <img
        src="https://i.pravatar.cc/100"
        alt="profile"
        className="w-20 h-20 rounded-full"
      />

      <div>

        <h2 className="text-xl font-bold">
          Samuel Kiran
        </h2>

        <p className="text-gray-500">
          Frontend Developer
        </p>

      </div>

    </div>
  );
}