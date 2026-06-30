import Navbar from "../components/Navbar";
import { useAuth } from "../contexts/AuthContext";

function DashboardPage() {
  const { user } = useAuth();

  return (
    <>
      <Navbar />

      <div className="min-h-screen flex justify-center items-center">
        <div className="bg-white p-6 shadow rounded text-center">
          <img
            src={user.avatar}
            alt={user.fullName}
            className="w-24 h-24 rounded-full mx-auto"
          />

          <h2 className="text-2xl mt-3">
            {user.fullName}
          </h2>

          <p>{user.email}</p>

          <p className="mt-2 text-gray-500">
            Username: {user.username}
          </p>

          <p className="text-gray-500">
            Joined:
            {" "}
            {new Date(
              user.createdAt
            ).toLocaleDateString()}
          </p>
        </div>
      </div>
    </>
  );
}

export default DashboardPage;