import { createContext, useContext, useMemo, useState } from "react";
import { clearUser, readProfile, readReports, readUser, writeProfile, writeReports, writeUser } from "../utils/storage.js";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState(readUser);
  const [allReports, setAllReports] = useState(readReports);
  const reports = useMemo(
    () => user ? allReports.filter((report) => report.ownerEmail === user.email) : [],
    [allReports, user],
  );

  const signIn = (email, name, role) => {
    const normalizedEmail = email.trim().toLowerCase();
    const savedProfile = readProfile(normalizedEmail);
    const emailName = normalizedEmail.split("@")[0]
      .split(/[._-]/)
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ");
    const nextUser = {
      email: normalizedEmail,
      name: name || savedProfile?.name || emailName,
      role: role || savedProfile?.role || "Student",
    };
    if (role) writeProfile(nextUser);
    writeUser(nextUser);
    setUser(nextUser);
  };

  const signOut = () => {
    clearUser();
    setUser(null);
  };

  const addReport = (report) => {
    if (!user?.email) throw new Error("A signed-in user is required to submit a report.");
    const nextReports = [
      { ...report, id: `EC-${Date.now().toString().slice(-5)}`, ownerEmail: user.email },
      ...allReports,
    ];
    writeReports(nextReports);
    setAllReports(nextReports);
  };

  const value = useMemo(() => ({ user, reports, signIn, signOut, addReport }), [user, reports, allReports]);
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};
