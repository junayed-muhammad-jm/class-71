import FrontLayout from "@/components/layout/FrontLayout";
import Login from "@/page/auth/Login";
import ResetPassword from "@/page/auth/ResetPassword";
import SentOtp from "@/page/auth/SentOtp";
import SignUp from "@/page/auth/Signup";
import BlogPage from "@/page/blog/BlogPage";


import ContactPage from "@/page/contact/Contact";
import HomePage from "@/page/home";
import SingleBlog from "@/page/Single-blog";

import { createBrowserRouter } from "react-router";

const router = createBrowserRouter([
  {
    path: "/",
    Component: FrontLayout,
    children: [
      {
        index: true,
        Component: HomePage,
      },
      {
        path: "/single-blog/:slug",
        Component: SingleBlog,
      },
      {
        path: "/contact",
        Component: ContactPage,
      },
      {
        path: "/blog-page",
        Component: BlogPage,
      },
      {
        path: "/login",
        Component: Login,
      },
       {
        path: "/sign-up",
        Component: SignUp,
      },
       {
        path: "/sent-otp",
        Component: SentOtp,
      },
       {
        path: "/reset-password",
        Component: ResetPassword,
      },
    ],
  },
]);

export default router;
