import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./app/auth/Login";
import Register from "./app/auth/Register";
import NotFound from "./components/NotFound";
import AuthInitializer from "./app/auth/AuthInitializer";
import AppGuard from "./app/auth/AppGuard";
import Dashboard from "./app/home/Dashboard/Dashboard";
import AppLayout from "./app/home/AppLayout";
import Leads from "./app/home/Leads/Leads";
import Pipeline from "./app/home/Pipeline/Pipeline";
import Contacts from "./app/home/Contacts/Contacts";
import Tasks from "./app/home/Tasks/Tasks";
import Notes from "./app/home/Notes/Notes";
import Settings from "./app/home/Settings/Settings";

const App = () => {
  return (
    <>
      <AuthInitializer />
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protacted Routes */}
          <Route
            element={
              <AppGuard>
                <AppLayout />
              </AppGuard>
            }
          >
            <Route path="/" element={<Dashboard />} />
            <Route path="/leads" element={<Leads />} />
            <Route path="/pipeline" element={<Pipeline />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="/tasks" element={<Tasks />} />
            <Route path="/notes" element={<Notes />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
          {/* Fallback */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
