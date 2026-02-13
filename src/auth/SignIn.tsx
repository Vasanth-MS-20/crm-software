import { SignIn } from "@clerk/clerk-react";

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
    <SignIn
      signUpUrl="/sign-up"
      afterSignInUrl="/after-auth"
      redirectUrl="/after-auth" // onSuccessfulSignIn
    />
  </div>
);

// export default () => <SignIn signUpUrl="/sign-up" fallbackRedirectUrl="/after-auth" forceRedirectUrl="/after-auth" />
