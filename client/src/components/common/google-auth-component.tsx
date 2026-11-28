import { GoogleLogin } from "@react-oauth/google";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { googleLogin } from "../../api/endpoints/auth/student-auth";
import { useDispatch } from "react-redux";
import { setToken } from "../../redux/reducers/authSlice";
import CONFIG_KEYS from "../../config";

export const isGoogleAuthConfigured = (): boolean => {
  const clientId = CONFIG_KEYS.GOOGLE_AUTH_CLIENT_ID || "";
  return clientId.endsWith(".apps.googleusercontent.com");
};

function GoogleAuthComponent(): JSX.Element | null {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  if (!isGoogleAuthConfigured()) {
    return null;
  }

  const errorMessage = (): void => {
    toast.error("Google sign-in failed. Please try again.", {
      position: toast.POSITION.BOTTOM_RIGHT,
    });
  };

  const handleSignInWithGoogle = (credential: string) => {
    googleLogin(credential)
      .then((response: any) => {
        const {
          accessToken,
          refreshToken,
        }: { accessToken: string; refreshToken: string } = response;
        dispatch(setToken({ accessToken, refreshToken, userType: "student" }));
        toast.success(response?.message, {
          position: toast.POSITION.BOTTOM_RIGHT,
        });
        if (response.status === "success") {
          navigate("/");
        }
      })
      .catch((error: any) => {
        toast.error(error?.data?.message || "Google sign-in failed.", {
          position: toast.POSITION.BOTTOM_RIGHT,
        });
      });
  };

  return (
    <div className='flex justify-center'>
      <GoogleLogin
        width='280px'
        size='large'
        logo_alignment='center'
        shape='pill'
        auto_select={false}
        type='standard'
        ux_mode='popup'
        onSuccess={(response) => {
          if (response?.credential) {
            handleSignInWithGoogle(response.credential);
          }
        }}
        onError={errorMessage}
      />
    </div>
  );
}

export default GoogleAuthComponent;
