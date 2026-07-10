import Image from "next/image";

const FILM_STOCKS = [
  {
    name: "Kodak Gold",
    rollId: "kodak_gold",
  },
];

const KodakGoldBox = () => {
  return (
    <div className="bg-[#ffb71d] rounded-xs w-[200] h-[120] grid grid-rows-[2fr_2fr_1fr]">
      <div></div>
      <div className="bg-[#241e20] relative">
        <div className="text-white p-2 flex flex-col z-2 relative">
          <p className="font-bold">
            <span className="text-[#ed1b24]">KODAK</span> GOLD
          </p>
          <p className="text-[9px] font-thin">COLOR NEGATIVE FILM</p>
        </div>
        <div className="text-white h-[20]">
          <div className="bg-[#a7228d] w-full h-[10] flex"></div>
          <p className="justify-end text-2xl font-extrabold bg-[#241e20] absolute bottom-1 right-3 pl-0.5 pr-0.5">
            200
          </p>
        </div>
      </div>
    </div>
  );
};

const Sprokets = () => {
  return (
    <div className="flex pb-1">
      {/* TODO: Figure out how many sprockets and how to make it scale. Maybe a max width? What about small screens? Probably can do some math based on the pixel size of the screen and the pixel size of the sprockets */}
      {Array(500)
        .fill(0)
        .map((val, index) => (
          <div
            className="group-hover:bg-[#161616] group-hover:border-2-red bg-white w-[8px] h-[12px] ml-1 rounded-xs"
            key={index}
          ></div>
        ))}
    </div>
  );
};

const KodakGoldStrip = () => {
  return (
    <div className="self-center group hover:bg-black hover:opacity-100 bg-[#e9a667] opacity-80 h-[100] w-full grid grid-rows-[1fr_1fr_4fr_1fr] overflow-hidden tranistion-all duration-700 ease-out">
      <div>
        <p className="text-[#872722] text-[8px] ml-2">KODAK FILM</p>
      </div>
      <Sprokets />
      <div className="flex">
        {/* TODO: Figure out exactly how many photos and how to make it scale */}
        {Array(20)
          .fill(0)
          .map((val, index) => (
            <div className="w-[80px] h-[54px] ml-1 mr-1" key={index}>
              <Image
                src="https://assets.photosbybenwyatt.com/Mt_Si.jpg"
                alt="Mt Si"
                width={2560}
                height={1697}
                className="invert opacity-70 group-hover:invert-0 group-hover:opacity-100 tranistion-all duration-700 ease-out"
              />
            </div>
          ))}
      </div>
      <Sprokets />
    </div>
  );
};

export default function FilmPage() {
  return (
    <div className="p-4">
      <h1 className="text-4xl">Film</h1>
      <div className=" w-full">
        <div className="w-[80%] m-auto">
          {[1, 2, 3].map((num) => (
            <div
              className="w-full p-4 flex"
              key={num}
            >
              <KodakGoldBox />
              <KodakGoldStrip />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
