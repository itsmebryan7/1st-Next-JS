// this shows card component

export default function PricingCard({ title, price, description }) {
  return (
    <>
      <div className="bg-gray-400 p-6 flex-1 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-2xl font-bold mb-4">{price}</p>
        <p className="text-black mb-12">{description}</p>
        <button className="w-full bg-blue-900 font-semibold p-4 rounded-lg text-gray-50 text-xl cursor-pointer hover:text-gray-700 hover:bg-gray-200 transition">
          Get Started
        </button>
      </div>
    
    </>
  )}
