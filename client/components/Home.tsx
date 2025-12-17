import { useState } from 'react'

interface User {
  carbsPerUnit: number
  carbsPerHalfUnit: number
  ISF: number
}

function Home() {
  const [unitType, setUnitType] = useState('mmol/l')
  const [user, setUser] = useState<User>({
    carbsPerUnit: 0,
    carbsPerHalfUnit: 0,
    ISF: 0,
  })

  // divide basic scenario: carbs amount in meal by user:
  // Carbohydrate insulin dose =
  // Total grams of carbohydrate in the meal
  // ÷ grams of carbohydrate disposed by 1 unit of insulin
  // (the grams of carbohydrate disposed of by 1 unit of insulin is the bottom number or denominator of the I:C ratio).

  function unitsByCarbSingleItem() {
    let incomingCarbsValue = 0
    const incomingCarbs = document.getElementById(
      'carbsInSingleItem',
    ) as HTMLInputElement
    if (incomingCarbs !== null) {
      incomingCarbsValue = Number(incomingCarbs.value)
    }
    const ratio = user.carbsPerUnit
    const unitsNum = incomingCarbsValue / ratio
    console.log(unitsNum.toFixed(2) + ' Units')
    document.getElementById('singleResult')!.textContent =
      unitsNum.toFixed(2) + ' Units'
  }

  // divide pre meal glucose target by pre meal current glucose level
  // High blood sugar correction dose =
  // Difference between actual blood glucose and target blood glucose*
  // ÷ correction factor or ISF.

  function glucoseTargetByCurrent() {
    const preMealTargetInput = document.getElementById(
      'preMealTarget',
    ) as HTMLInputElement
    let preMealTargetValue: number
    if (preMealTargetInput !== null) {
      preMealTargetValue = Number(preMealTargetInput.value)
    } else {
      console.error('preMealActual element not found')
      return 0
    }
    const preMealActualInput = document.getElementById(
      'preMealActual',
    ) as HTMLInputElement
    let preMealActualValue: number
    if (preMealActualInput !== null) {
      preMealActualValue = Number(preMealActualInput.value)
    } else {
      console.error('preMealActual element not found')
      return 0
    }
    const glucoseDifference = preMealActualValue - preMealTargetValue
    const result = glucoseDifference / user.ISF
    console.log(result + 'units')
    document.getElementById('glucoseDifResult')!.textContent =
      result.toFixed(2) + ' Units'
  }

  const handleUserChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault()
    const { name, value } = e.target
    setUser((previousData) => ({
      ...previousData,
      [name]: value,
    }))
  }

  return (
    <div className="p-4 flex flex-col md:flex-row ">
      <div className="mt-4 p-2 border-2 border-b-neutral-950 rounded lg w-full md:w-1/4 bg-emerald-50">
        <h1 className="font-bold">Setup</h1>
        <p className="text-sm my-2">
          Please enter the following info based on discussion with your doctor
          or dietician
        </p>
        <form className="">
          <label htmlFor="ISF">
            Insulin Sensitivity Factor (How much 1 unit of insulin lowers your
            blood glucose)
          </label>
          <br />
          <div className="flex">
            <input
              type="number"
              id="ISF"
              name="ISF"
              value={user.ISF}
              onChange={handleUserChange}
            ></input>
            <p className="relative top-1">{unitType}</p>
          </div>
          <br />
          <label htmlFor="carbsPerUnit">
            Carbs per unit (How many grams of carbohydrate are “disposed of” by
            1 unit of insulin)
          </label>
          <br />
          <input
            type="number"
            id="carbsPerUnit"
            name="carbsPerUnit"
            value={user.carbsPerUnit}
            onChange={handleUserChange}
          ></input>
          <br />
          <label htmlFor="carbsPerHalfUnit">
            Carbs per half unit (How many grams of carbohydrate are “disposed
            of” by 1/2 unit of insulin)
          </label>
          <br />
          <input
            type="number"
            id="carbsPerHalfUnit"
            name="carbsPerHalfUnit"
            value={user.carbsPerHalfUnit}
            onChange={handleUserChange}
          ></input>
          <br />
        </form>
      </div>
      <div className="mt-2 md:m-4 border-2 border-b-neutral-950 rounded lg  w-full md:w-3/4">
        <h2 className="p-2 w-full bg-emerald-50 border-y border-y-emerald-200">
          Single Item
        </h2>
        <form className="p-2">
          <label htmlFor="carbsInItem">How many carbs are in the item</label>
          <br />
          <input
            type="number"
            className="my-2"
            name="carbsInItem"
            id="carbsInSingleItem"
          ></input>
          <br />
          <button
            className="p-1 my-1.5 border-2 border-black bg-emerald-50  hover:bg-emerald-100 active:bg-emerald-200 font-medium rounded-md text-sm text-center "
            type="button"
            onClick={() => unitsByCarbSingleItem()}
          >
            Calculate
          </button>

          <div className="result-area">
            Result: <span id="singleResult">0</span>
          </div>
        </form>
        <h2 className="p-2 w-full bg-emerald-50 border-y border-y-emerald-200">
          Glucose level correction
        </h2>
        <form className="p-2">
          <label htmlFor="preMealActual">Your current glucose reading</label>
          <div className="flex">
            <br />
            <input
              type="number"
              className="my-2"
              name="preMealActual"
              id="preMealActual"
            ></input>
            <p className="relative top-1">{unitType}</p>
          </div>

          <label htmlFor="preMealTarget">
            Your target glucose level for after your meal
          </label>
          <div className="flex">
            <input
              type="number"
              className="my-2"
              name="preMealTarget"
              id="preMealTarget"
            ></input>
            <p className="relative top-1">{unitType}</p>
          </div>
          <button
            className="p-1 my-1.5 border-2 border-black bg-emerald-50  hover:bg-emerald-100 active:bg-emerald-200 font-medium rounded-md text-sm text-center "
            type="button"
            onClick={() => glucoseTargetByCurrent()}
          >
            Calculate
          </button>

          <div className="result-area">
            Result: <span id="glucoseDifResult">0</span>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Home
