import React, { Suspense } from "react";
import Loader from "../../../components/Loader/Loader"
import ProtectedRoute from "../../../routes/protectedRoute";


const Contact = React.lazy(() => import("./Contact"));

const ContactContainer = () => {
  return (
    <Suspense fallback={<Loader/>}>
      <Contact />
    </Suspense>
  );
};

const ContactConfig = {
  path: "/contact",
  title: "Contact",
  content: (
    <ProtectedRoute authProtector={true}>
      <ContactContainer />
    </ProtectedRoute>
  ),
};

export default ContactConfig;