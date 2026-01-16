"use client";

import { useEffect } from "react";
import { Provider } from "react-redux";
import { store } from "../../store";
import { login } from "../../store/auth/authSlice";

function AuthHydrator({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const match = document.cookie.match(/accessToken=([^;]+)/);
    if (match) {
      store.dispatch(
        login.fulfilled({ accessToken: match[1], email: "" }, "", {
          email: "",
          password: "",
        })
      );
    }
  }, []);

  return <>{children}</>;
}

export default function ReduxProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Provider store={store}>
      <AuthHydrator>{children}</AuthHydrator>
    </Provider>
  );
}
