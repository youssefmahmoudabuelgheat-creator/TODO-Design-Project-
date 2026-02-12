export default function Btn() {
  return (
    <div className="inline-flex border border-gray-300 rounded-md overflow-hidden bg-white w-fit">
      <button className="px-6 py-2 text-[14px] cursor-pointer text-gray-500 hover:text-black hover:bg-red-100">
        الكل
      </button>

      <button className="px-6 py-2 text-[14px] cursor-pointer text-gray-500 hover:text-black border-x border-gray-300 hover:bg-red-100">
        منجز
      </button>

      <button className="px-6 py-2 text-[14px] cursor-pointer text-gray-500 hover:text-black hover:bg-red-100 ">
        غير منجز
      </button>
    </div>
  );
}
