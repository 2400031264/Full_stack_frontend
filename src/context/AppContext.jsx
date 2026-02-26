import { createContext, useContext, useState } from "react";
import { initialIssues, amenities as initialAmenities } from "../data/cityData.jsx";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [currentPage, setCurrentPage] = useState("home");
  const [issues, setIssues] = useState(initialIssues);
  const [amenitiesData] = useState(initialAmenities);
  const [feedback, setFeedback] = useState([
    { id: 1, author: "Bob Johnson", amenityId: 3, amenityName: "City Sports Complex", rating: 4, comment: "Great facilities, but parking can be difficult.", date: "2026-02-18" },
    { id: 2, author: "Alice Wilson", amenityId: 2, amenityName: "National Museum", rating: 5, comment: "Amazing exhibits! Well worth the visit.", date: "2026-02-15" },
  ]);

  const login = (userType) => {
    if (userType === "citizen") {
      setCurrentUser({ name: "John Citizen", role: "User", type: "citizen" });
      setCurrentPage("dashboard");
    } else if (userType === "admin") {
      setCurrentUser({ name: "City Administrator", role: "Administrator", type: "admin" });
      setCurrentPage("admin-dashboard");
    }
  };

  const logout = () => {
    setCurrentUser(null);
    setCurrentPage("home");
  };

  const addIssue = (issue) => {
    const newIssue = {
      ...issue,
      id: Date.now(),
      date: new Date().toISOString().split("T")[0],
      reporter: currentUser?.name || "Anonymous",
      status: "open",
    };
    setIssues(prev => [...prev, newIssue]);
  };

  const addFeedback = (fb) => {
    const amenity = amenitiesData.find((a) => a.id === parseInt(fb.amenityId));
    const newFb = {
      ...fb,
      id: Date.now(),
      amenityName: amenity?.name || "",
      date: new Date().toISOString().split("T")[0],
      author: currentUser?.name || "Anonymous",
    };
    setFeedback(prev => [newFb, ...prev]);
  };

  return (
    <AppContext.Provider value={{
      currentUser, currentPage, setCurrentPage,
      issues, setIssues, addIssue,
      feedback, addFeedback,
      amenitiesData, login, logout,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
