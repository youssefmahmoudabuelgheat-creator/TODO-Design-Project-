import Btn from "./Btn";
import MaintainenceBtn from "./MaintainenceBtn";
import Missions from "./Missions";

export default function Style() {
  return (
    <div className="min-h-screen bg-[#242424] flex items-center justify-center p-6">
      <div className="w-full max-w-[700px] bg-white rounded-md border-2 p-8">
        <h1 className="text-black font-bold text-[80px] text-center">مهامي</h1>
        <hr className="my-4" />

        <div className="flex justify-center">
          <Btn />
        </div>

        <div className="mt-6">
          <Missions />
        </div>

        <div className="mt-6">
          <MaintainenceBtn />
        </div>
      </div>
    </div>
  );
}
