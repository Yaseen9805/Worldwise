import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
} from "react";

const CitiesContext = createContext();

const BASE_URL = `http://localhost:9000`;

const InitialState = {
  cities: [],
  isLoading: false,
  currentCity: {},
  error: "",
};

function reducer(state, action) {
  switch (action.type) {
    case "loading":
      return { ...state, isLoading: true };
    case "cities/loaded":
      return { ...state, isLoading: false, cities: action.payload };
    case "city/created":
      return {
        ...state,
        isLoading: false,
        cities: [...state.cities, action.payload],
        currentCity: action.payload,
      };
    case "city/loaded":
      return { ...state, isLoading: false, currentCity: action.payload };
    case "city/deleted":
      return {
        ...state,
        isLoading: false,
        cities: state.cities.filter((city) => city.id !== action.payload),
        currentCity: {},
      };
    case "rejected":
      return { ...state, isLoading: false, error: action.payload };
    default:
      throw new Error("Unknown action type");
  }
}

function CitiesProvider({ children }) {
  // const [cities, setCities] = useState([]);
  // const [isLoading, setIsLoading] = useState(false);
  // const [currentCity, setCurrentCity] = useState({});
  const [{ cities, isLoading, currentCity, error }, dispatch] = useReducer(
    reducer,
    InitialState,
  );

  useEffect(function () {
    try {
      dispatch({ type: "loading" });
      fetch(`${BASE_URL}/cities`)
        .then((res) => res.json())
        .then((data) => dispatch({ type: "cities/loaded", payload: data }));
    } catch {
      dispatch({ type: "rejected", payload: `There was a error loading data` });
    }
  }, []);
  const getCity = useCallback(
    function getCity(id) {
      if (Number(id) === currentCity.id) return;
      dispatch({ type: "loading" });

      fetch(`${BASE_URL}/cities/${id}`)
        .then((res) => res.json())
        .then((data) => {
          dispatch({ type: "city/loaded", payload: data });
        })
        .catch(
          dispatch({
            type: "rejected",
            payload: `There was a error loading the city`,
          }),
        );
    },
    [currentCity.id],
  );
  async function createCity(newCity) {
    try {
      dispatch({ type: "loading" });

      const res = await fetch(`${BASE_URL}/cities`, {
        method: "POST",
        body: JSON.stringify(newCity),
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await res.json();
      dispatch({ type: "city/created", payload: data });
    } catch {
      dispatch({
        type: "rejected",
        payload: `There was a error creating the city`,
      });
    }
  }
  async function DeleteCity(id) {
    dispatch({ type: "loading" });

    try {
      await fetch(`${BASE_URL}/cities/${id}`, {
        method: "DELETE",
      });
      dispatch({ type: "city/deleted", payload: id });
    } catch {
      dispatch({
        type: "rejected",
        payload: `There was a error deleting the city`,
      });
    }
  }

  return (
    <CitiesContext.Provider
      value={{
        cities,
        isLoading,
        currentCity,
        getCity,
        createCity,
        DeleteCity,
        error,
      }}
    >
      {children}
    </CitiesContext.Provider>
  );
}

function useCities() {
  const context = useContext(CitiesContext);
  if (context === undefined) {
    throw new Error("defined outside the Provider");
  }
  return context;
}
export { CitiesProvider, useCities };
