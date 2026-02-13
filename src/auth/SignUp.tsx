import { SignUp } from "@clerk/clerk-react";

// eslint-disable-next-line react-refresh/only-export-components
export default () => (
  <div
    className=""
    style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100dvh",
      width: "100dvw",
    }}
  >
    <SignUp signInUrl="/sign-in" redirectUrl="/after-auth" />
  </div>
);

// export default () => <SignUp signInUrl='/sign-in' fallbackRedirectUrl="/after-auth" forceRedirectUrl="/after-auth" />
