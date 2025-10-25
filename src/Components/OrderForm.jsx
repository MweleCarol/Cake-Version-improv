import { X, Calendar, Cake, User, MessageSquare } from "lucide-react";

const OrderForm = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg p-6 w-96 relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
        >
          <X size={20} />
        </button>
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Cake /> Place Your Order
        </h2>
        <form className="space-y-3">
          <div className="flex items-center gap-2">
            <User size={18} />
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border rounded p-2"
            />
          </div>
          <div className="flex items-center gap-2">
            <MessageSquare size={18} />
            <input
              type="text"
              placeholder="Message / Special Request"
              className="w-full border rounded p-2"
            />
          </div>
          <div className="flex items-center gap-2">
            <Calendar size={18} />
            <input
              type="date"
              className="w-full border rounded p-2"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-pink-500 text-white p-2 rounded hover:bg-pink-600"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default OrderForm;
