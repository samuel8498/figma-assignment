export default function Modal({
  isOpen,
  onClose,
}) {

  if (!isOpen) return null;

  return (

    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

      <div className="bg-white p-6 rounded-xl w-96">

        <h2 className="text-2xl font-bold mb-4">
          Welcome Samuel 👋
        </h2>

        <p className="mb-6">
          This is a React Dashboard Modal Popup.
        </p>

        <button
          onClick={onClose}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg"
        >

          Close

        </button>

      </div>

    </div>
  );
}