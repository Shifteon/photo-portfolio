import Image from "next/image";

const FILM_STOCKS = [
  {
    name: "Kodak Gold",
    rollId: "kodak_gold",
  },
];

const KodakGoldBox = () => {
  return (
    <div className="grid h-[120] w-[200] grid-rows-[2fr_2fr_1fr] rounded-xs bg-[#ffb71d]">
      <div></div>
      <div className="relative bg-[#241e20]">
        <div className="relative z-2 flex flex-col p-2 text-white">
          <p className="font-bold">
            <span className="text-[#ed1b24]">KODAK</span> GOLD
          </p>
          <p className="text-[9px] font-thin">COLOR NEGATIVE FILM</p>
        </div>
        <div className="h-[20] text-white">
          <div className="flex h-[10] w-full bg-[#a7228d]"></div>
          <p className="absolute right-3 bottom-1 justify-end bg-[#241e20] pr-0.5 pl-0.5 text-2xl font-extrabold">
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
            className="group-hover:border-2-red ml-1 h-[12px] w-[8px] rounded-xs bg-white group-hover:bg-[#161616]"
            key={index}
          ></div>
        ))}
    </div>
  );
};

const KodakGoldStrip = () => {
  return (
    <div className="group tranistion-all grid h-[100] w-full grid-rows-[1fr_1fr_4fr_1fr] self-center overflow-hidden bg-[#e9a667] opacity-80 duration-700 ease-out hover:bg-black hover:opacity-100">
      <div>
        <p className="ml-2 text-[8px] text-[#872722]">KODAK FILM</p>
      </div>
      <Sprokets />
      <div className="flex">
        {/* TODO: Figure out exactly how many photos and how to make it scale */}
        {Array(20)
          .fill(0)
          .map((val, index) => (
            <div className="mr-1 ml-1 h-[54px] w-[80px]" key={index}>
              <Image
                src="https://assets.photosbybenwyatt.com/Mt_Si.jpg"
                alt="Mt Si"
                width={2560}
                height={1697}
                sizes="80px"
                quality={80}
                className="tranistion-all opacity-70 invert duration-700 ease-out group-hover:opacity-100 group-hover:invert-0"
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
      <div className="w-full">
        <div className="m-auto w-[80%]">
          {[1, 2, 3].map((num) => (
            <div className="flex w-full p-4" key={num}>
              <KodakGoldBox />
              <KodakGoldStrip />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
