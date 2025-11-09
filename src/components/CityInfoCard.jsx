/* eslint-disable react/prop-types */
function CityInfoCard({children}) {
    return (
      <div className="w-[48%] gap-3 lg:gap-0 flex flex-col tracking-widest justify-around border-0 px-3 py-3 lg:py-0 border-[#1f2937] h-full rounded-xl bg-[#18212f]/30 text-lg text-left">
        {children}
      </div>
    );
}

export default CityInfoCard
