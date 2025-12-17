export function Header() {
  return (
    <div className="flex flex-col md:flex-row justify-between w-full bg-emerald-50 p-2  ">
      <h1 className="text-2xl place-content-center font-semibold">
        Type 1 Diabetes Carb Calculator
      </h1>
      <h2 className="w-full md:w-3/4 text-xs  text-[#f00] font-mono bg-white border-2 border-e-red-600 p-2">
        Note: This site is simply a code exercise and should never be treated as
        medical advice. Please rely on your own intuition and advice from
        medical professionals, not student coders with questionable math skills.
      </h2>
    </div>
  )
}
