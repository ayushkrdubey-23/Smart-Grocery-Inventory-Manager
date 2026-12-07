import { createContext, useContext, useState } from "react";

const HouseholdContext = createContext();

export function HouseholdProvider({ children }) {
  const [household, setHousehold] = useState(null);

  return (
    <HouseholdContext.Provider value={{ household, setHousehold }}>
      {children}
    </HouseholdContext.Provider>
  );
}

export function useHousehold() {
  return useContext(HouseholdContext);
}

export default HouseholdContext;
