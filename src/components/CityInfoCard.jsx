/* eslint-disable react/prop-types */
function CityInfoCard({children}) {
    return (
      <div className="w-[48%] flex flex-col tracking-widest justify-around border px-3 border-[#1f2937] h-full rounded-xl bg-[#18212f] text-lg text-left">
        {children}
      </div>
    );
}

export default CityInfoCard
