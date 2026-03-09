import { createBrowserRouter } from "react-router";
import { Landing } from "./pages/Landing";
import { Upload } from "./pages/Upload";
import { Dashboard } from "./pages/Dashboard";
import { DocumentViewer } from "./pages/DocumentViewer";
import { Chat } from "./pages/Chat";
import { Documents } from "./pages/Documents";
import { Settings } from "./pages/Settings";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Landing,
  },
  {
    path: "/upload",
    Component: Upload,
  },
  {
    path: "/dashboard",
    Component: Dashboard,
  },
  {
    path: "/documents",
    Component: Documents,
  },
  {
    path: "/settings",
    Component: Settings,
  },
  {
    path: "/document/:id",
    Component: DocumentViewer,
  },
  {
    path: "/chat/:id",
    Component: Chat,
  },
]);
