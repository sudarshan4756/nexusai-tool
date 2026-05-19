import { RouterProvider, useRouter } from "./lib/router";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import Generator from "./pages/Generator";
import Login from "./pages/Login";
import Pricing from "./pages/Pricing";
import Chat from "./pages/Chat";
import Deployments from "./pages/Deployments";
import Billing from "./pages/Billing";
import Admin from "./pages/Admin";
import Docs from "./pages/Docs";
import Settings from "./pages/Settings";

function Routes() {
  const { path } = useRouter();
  const p = path.split("?")[0];

  if (p === "/" || p === "") return <Landing />;
  if (p === "/dashboard") return <Dashboard />;
  if (p === "/generator") return <Generator />;
  if (p === "/chat") return <Chat />;
  if (p === "/deployments") return <Deployments />;
  if (p === "/billing") return <Billing />;
  if (p === "/admin") return <Admin />;
  if (p === "/docs") return <Docs />;
  if (p === "/settings") return <Settings />;
  if (p === "/pricing") return <Pricing />;
  if (p === "/login") return <Login mode="login" />;
  if (p === "/register") return <Login mode="register" />;
  return <Landing />;
}

export default function App() {
  return (
    <RouterProvider>
      <Routes />
    </RouterProvider>
  );
}
