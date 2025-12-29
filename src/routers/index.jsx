/* eslint-disable no-unused-vars */
import { createBrowserRouter } from "react-router-dom";

import HomePage from "../pages/HomePage";
import RootLayout from "../layouts/RootLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
    ],
  },
]);
