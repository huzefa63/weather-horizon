/* eslint-disable react/prop-types */
function StartSearch({children}) {
    return (
      <div className="bg-[#18212f] text-[#e5e7eb] p-3 text-2xl tracking-widest border flex flex-col justify-around items-center border-[#1f2937] rounded-lg h-[30%] lg:w-[60%] w-[90%] lg:text-left text-center absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2">
        {children}
      </div>
    );
}
export default StartSearch