import { RouterProvider } from "react-router";
import router from "./routes/app.routes";
import "./features/shared/styles/global.scss";
import "./features/shared/styles/button.scss";
import { AuthProvider } from "./features/auth/context/auth.context";
import {SongsProvider} from "./features/home/context/songs.context"

function App() {
  return (
    <>
    <AuthProvider>
      <SongsProvider>
        <RouterProvider router={router} />
      </SongsProvider>
    </AuthProvider>
    </>
  );
}


export default App;
