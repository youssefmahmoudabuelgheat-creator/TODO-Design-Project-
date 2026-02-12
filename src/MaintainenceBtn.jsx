export default function MaintainenceBtn() {
  return (
    <>
      {/* maintaine buttons */}
      <div className=" w-\[100%] mr-5 ">
        <button className="bg-pink-600 px-10 py-4 m-3 text-white text-[18px] rounded-md hover:bg-pink-500 cursor-pointer transition-all ">
          اضافه
        </button>
        <button className="bg-white text-gray-400 m-3 hover:text-black px-10 py-4 hover:bg-cyan-100 text-[18px] border-2 rounded-md transition-all cursor-pointer">
          عنوان المهمه
        </button>
      </div>
    </>
  );
}
