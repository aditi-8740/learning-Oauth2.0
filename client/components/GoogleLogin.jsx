import {useGoogleLogin} from "@react-oauth/google";
import { googleAuth } from "../api/axios";
import { useNavigate } from "react-router-dom";

export function GoogleLogin (){
    const navigate = useNavigate();

    const responseGoogle = async (authResult)=>{
        try {
            if(authResult['code']){
                const result = await googleAuth(authResult.code);
                const {email , name, picture} = result.data.user;
                console.log(result.data);

                localStorage.setItem('user', JSON.stringify(result.data.user));
                localStorage.setItem('token', JSON.stringify(result.data.token))

                navigate('/dashboard');
            }
            
        } catch (error) {
            console.log("error while requesting google code :  ",error);
        }
    }

    const googleLogin = useGoogleLogin({
        onSuccess: responseGoogle,
        onError: responseGoogle,
        flow: "auth-code"
    });

    return (
        <>
            <button type="button" onClick={googleLogin} style={{ width: '50%' }}>
                Login with Google
            </button>
        </>
    );
} 