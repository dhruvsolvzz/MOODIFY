import { RouterProvider } from "react-router";
import router from "./routes/app.routes";
import "./features/shared/styles/global.scss";
import "./features/shared/styles/button.scss";
import { AuthProvider } from "./features/auth/context/auth.context";

function App() {
  return (
    <>
    <AuthProvider>
        <RouterProvider router={router} />
    </AuthProvider>
    </>
  );
}

export default App;
