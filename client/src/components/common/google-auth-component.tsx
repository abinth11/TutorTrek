import { GoogleLogin } from "@react-oauth/google";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { googleLogin } from "../../api/endpoints/auth/student-auth";
import { useDispatch } from "react-redux";
import { setToken } from "../../redux/reducers/authSlice";
import CONFIG_KEYS from "../../config";

function GoogleAuthComponent(): JSX.Element | null {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const clientId = CONFIG_KEYS.GOOGLE_AUTH_CLIENT_ID || "";
  const isGoogleConfigured = clientId.endsWith(".apps.googleusercontent.com");

  if (!isGoogleConfigured) {
    return null;
  }

  const errorMessage = (): void => {
    toast.error("error from google login", {
      position: toast.POSITION.BOTTOM_RIGHT,
    });
  };

  const handleSignInWithGoogle = (credential: string) => {
    googleLogin(credential)
      .then((response: any) => {
        const {
          accessToken,
          refreshToken,
        }: { accessToken: string; refreshToken: string } = response
        dispatch(setToken({ accessToken, refreshToken,userType:"student" }));
        toast.success(response?.message, {
          position: toast.POSITION.BOTTOM_RIGHT,
        });
        response.status==="success"&&navigate("/");
      })
      .catch((error:any) => {
        toast.error(error?.data?.message, {
          position: toast.POSITION.BOTTOM_RIGHT,
        });
      });
  };

  return (
    <div className='mb-5 '>
      <div className="flex justify-center">
      <GoogleLogin
        width="280px" // Small devices
        size='large'
        // theme="filled_blue"
        logo_alignment="center"
        shape="pill"
        auto_select={false}
        type="standard"
        ux_mode="popup"
          onSuccess={(response) => {
            if (response) {
              handleSignInWithGoogle(response.credential ?? "empty response");
            }
          }}
          onError={errorMessage}
        />
      </div>
    </div>
  );
}

export default GoogleAuthComponent;
