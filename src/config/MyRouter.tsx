import { createBrowserRouter } from "react-router-dom";
import { MY_ROUTE } from "../common/Common";
import AuthWrapper from "./AuthWrapper";

export const MyRouter = createBrowserRouter([
  {
    path: MY_ROUTE.ROOT,
    element: <AuthWrapper />,
    errorElement: <div>Not found</div>,
    children: [],
  },
]);
