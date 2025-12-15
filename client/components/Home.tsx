function Home() {
  const user = {
    carbsPerUnit: 15,
    carbsPerHalfUnit: 7.5,
    insulinSensitivityFactor: 50,
  }

  // divide basic scenario: carbs amount in meal by user
  function unitsByCarbs(ratio: number, incomingCarbs: number) {
    const unitsNum = incomingCarbs / ratio
    console.log(unitsNum.toFixed(2) + ' Units')
    return unitsNum.toFixed(2) + ' Units'
  }

  // divide pre meal glucose target by pre meal current glucose level
  function glucoseTargetByCurrent(
    premealTarget: number,
    premealActual: number,
    unitType: string,
  ) {
    return
  }

  return (
    <div>
      <h2>Home</h2>
      <button onClick={() => unitsByCarbs(user.carbsPerUnit, 25.7)}>
        Test
      </button>
    </div>
  )
}

export default Home
