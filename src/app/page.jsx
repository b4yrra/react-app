import Image from "next/image";

export default function Home() {
  return (
    <div className="flex justify-center mt-50">
      <div className="grid grid-cols-3 gap-10">
        <Cards />
        <Cards2 />
        <Cards />
      </div>
    </div>
  );
}

const Cards = () => {
  return (
    <div className="p-2 bg-white w-75 rounded-4xl h-fit">
      <Profile />
      <div className="flex flex-col gap-8 py-4 px-6">
        <CardInfo />
        <CardFooter />
      </div>
    </div>
  );
};

const Cards2 = () => {
  return (
    <div className="p-2 bg-white w-75 rounded-4xl h-fit">
      <div className="bg-[url('/image.jpg')] bg-cover bg-center w-full h-124 rounded-4xl flex items-end border-2 border-solid border-gray-300">
        <div className="flex flex-col gap-8 py-4 px-6 backdrop-blur-2xl rounded-b-4xl">
          <CardInfo2 />
          <CardFooter2 />
        </div>
      </div>
    </div>
  );
};

const Profile = () => {
  return (
    <div>
      <img src="/pfp.png" alt="" />
    </div>
  );
};

const CardInfo = () => {
  return (
    <div className="flex flex-col gap-2 text-black">
      <div className="flex gap-3 items-center">
        <h1 className="text-2xl font-semibold">Sophie Bennett</h1>
        <img className="h-5" src="/verify.png" alt="" />
      </div>
      <div>
        <p className="text-0.5xl text-gray-400">
          Product Designer who focuses on simplicity & usability.{" "}
        </p>
      </div>
    </div>
  );
};

const CardInfo2 = () => {
  return (
    <div className="flex flex-col gap-2 text-white">
      <div className="flex gap-3 items-center">
        <h1 className="text-2xl font-semibold">Sophie Bennett</h1>
        <img className="h-5" src="/verify.png" alt="" />
      </div>
      <div>
        <p className="text-0.5xl">
          Product Designer who focuses on simplicity & usability.{" "}
        </p>
      </div>
    </div>
  );
};

const CardFooter = () => {
  return (
    <div className="flex justify-between items-center">
      <div className="flex gap-4">
        <div className="flex gap-2">
          <img className="w-5" src="/file.svg" alt="" />
          <p className="text-black font-semibold tracking-[-0.5px]">312</p>
        </div>
        <div className="flex gap-2">
          <img className="w-5" src="/globe.svg" alt="" />
          <p className="text-black font-semibold tracking-[-0.5px]">48</p>
        </div>
      </div>
      <div className="bg-linear-to-bl from-gray-300 to-gray-200 px-3 py-1 rounded-3xl">
        <div className="flex items-center gap-2 text-black">
          Follow <span className="text-3xl">+</span>
        </div>
      </div>
    </div>
  );
};

const CardFooter2 = () => {
  return (
    <div className="flex justify-between items-center">
      <div className="flex gap-4">
        <div className="flex gap-2">
          <img className="w-5" src="/file.svg" alt="" />
          <p className="text-white font-semibold tracking-[-0.5px]">312</p>
        </div>
        <div className="flex gap-2">
          <img className="w-5" src="/globe.svg" alt="" />
          <p className="text-white font-semibold tracking-[-0.5px]">48</p>
        </div>
      </div>
      <div className="bg-white px-3 py-1 rounded-3xl">
        <div className="flex items-center gap-2 text-black">
          Follow <span className="text-3xl">+</span>
        </div>
      </div>
    </div>
  );
};
