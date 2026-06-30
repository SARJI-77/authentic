import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  getUser,
  loginUser,
  createUser,
  checkUsername,
} from "../services/authApi";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const [isLoading, setIsLoading] =
    useState(true);

  const login = async ({ email, password }) => {
    const users = await loginUser(email);

    const found = users[0];

    if (!found)
      throw new Error("User not found");

    if (found.password !== password)
      throw new Error("Invalid password");

    localStorage.setItem("userId", found.id);

    setUser(found);

    return found;
  };

  const register = async (data) => {
    const existing = await checkUsername(
      data.username
    );

    if (existing.length)
      throw new Error("Username exists");

    const user = {
      ...data,
      avatar:
        "https://i.pravatar.cc/150",
      createdAt:
        new Date().toISOString(),
    };

    return await createUser(user);
  };

  const logout = () => {
    localStorage.removeItem("userId");
    setUser(null);
  };

  const fetchCurrentUser =
    async () => {
      const id =
        localStorage.getItem(
          "userId"
        );

      if (!id) {
        setIsLoading(false);
        return;
      }

      try {
        const data =
          await getUser(id);

        setUser(data);
      } catch {
        logout();
      } finally {
        setIsLoading(false);
      }
    };

  const isAuthenticated =
    () => !!user;

  useEffect(() => {
    fetchCurrentUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        register,
        logout,
        fetchCurrentUser,
        isAuthenticated,
        checkUsername,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};