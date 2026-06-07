import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { GoogleLogin } from "../components/GoogleLogin";
import Dashboard from "../components/Dashboard";
import NotFound from "../components/NotFound";
import { GoogleOAuthProvider } from "@react-oauth/google";

function App() {
  const GoogleAuthWrapper = () => {
    return (
      <GoogleOAuthProvider clientId="30840045141-sf1kq6htob85ju38ql7ug34qm7ohg1a5.apps.googleusercontent.com">
        <GoogleLogin></GoogleLogin>
      </GoogleOAuthProvider>
    );
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<GoogleAuthWrapper />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

// https://accounts.google.com/signin/oauth/id?authuser=1&part=AJi8hAMNFC7ZbX8kvGnDt4DvXSq1BPntfHvVrJvlLYTnUExvIC7e6Z64OI7vInch5bdpvm2_peqXsF4dN9iXYqJneAtj6CT-osUVO27Pbx8jfgStJ8lokQQY0o6-qb-UHI_m1erATe3H00jXvk2jxEiVAzvPRI5SEQFJF3K8KNwCkc9SJGWJX69FXVCJicZXE556qTPaiqk7kyvUCQc_Ko_wdrrmMro2Iy1tBDmP3V_hC9M7PwKjDWEkk-FPN8sf7E_8i7TdE6NPRpxcs4ywN-DKiMXZCYcmNstgG-pNC3EpnVSorVL_gyr76xvSEb7cNK8oHc_2JPv4jy3Nqk531H72e2RdtfaGxj0QKSSCnSEMBDK8xFU6KgFLADvXp4VBAxVRz65JGqrwyP4s4whUvlmbKsntG4eYdFamfzCjP_pG4MOvraxzi6xXS3T5rHzuPgZ4ptJev3UFu3fxLijSNFtE-KOjaG2_uD6c_FTooZ7qtO7SshsSngNFGkBcUy3oa1mZwrWk_NSp6ge1_PZ-vLIJYjZjwMTrPtV4HJshf0HPFni44-P6Py9NKadj01FbGDzKWtxBKAt0KtWwztzxPE2rNJQdtwrpj-2thvTmAmWBgZVTfV5I1GO6O1c8vLtUMIeKjq64iDATmA0s5nI0Zw8e6SCq9sstHL3o1a0qRto02ATrta_WjDgOfJb7ShyLLr4Qy7uKyGoWM0bQgRZWctpS9e_JU-oBV4vtHdStXyxqhHbEgpp3bvKK-eTetvU7oeCq5pCn07GtC-Dz5SawpTIbhmPXsJ-PhtdfgIUVK9H63urhPr38tdI7Kkj0yWXnJOZ4mXUjBLu2veuK-wTyjxrWSyvf70Rjdw&flowName=GeneralOAuthFlow&as=S858703651%3A1780808012142550&client_id=30840045141-sf1kq6htob85ju38ql7ug34qm7ohg1a5.apps.googleusercontent.com&rapt=AEjHL4P_WeFaBbT6ZmegBi2-S3Jk6lwfWQJ6IGE2ORPZ_sohUod5phgUx6jDCx1MdhCmxJ5cXOh9juLaQXQZ7lezddU0r8CUaSa1CDhyYit0QBc7YY38IZI#

// https://accounts.google.com/v3/signin/accountchooser?access_type=offline&client_id=30840045141-sf1kq6htob85ju38ql7ug34qm7ohg1a5.apps.googleusercontent.com&display=popup&enable_granular_consent=true&gis_params=GBMqK0w1NXdGM3l6RVJhalB4Z2p5K0hJY3FSMi83QVd1V0YxcVVGeVpjY3M2TW84AUIKYXV0aDY3ODE5NGgB&gislp=1&gsiwebsdk=gis_attributes&include_granted_scopes=true&origin=http%3A%2F%2Flocalhost%3A5173&prompt=consent&redirect_uri=gis_transform&response_mode=form_post&response_type=code&scope=openid+profile+email&upstream_experiment_id=117788636&dsh=S1444156125%3A1780809009518889&o2v=1&service=lso&flowName=GeneralOAuthFlow&opparams=%253Fgislp%253D1%2526response_mode%253Dform_post%2526enable_granular_consent%253Dtrue%2526gis_params%253DGBMqK0w1NXdGM3l6RVJhalB4Z2p5K0hJY3FSMi83QVd1V0YxcVVGeVpjY3M2TW84AUIKYXV0aDY3ODE5NGgB%2526upstream_experiment_id%253D117788636&continue=https%3A%2F%2Faccounts.google.com%2Fsignin%2Foauth%2Fconsent%3Fauthuser%3Dunknown%26part%3DAJi8hANnl7noh_NvnXRwr1YdfRMneZ59gaRp3eZ3smVE2YvI03Zy0B-ZMzNmmKDKtzCvsdntU9bTv6OOWe3MxqV-OYgfidbREIQOrc82Jl_bnX7KaTY_Gv1RquqAF8Kt2jidKhTW7PBxZdDgd2ztro3Ve67FC6yKG0wW2hkaup05nqMif654iXxnB-eC9PWXqVBtIe93NKxTIAYMKqlivTTlrsk4wQAUEiEjnchteQsOnNfRTC-6qDeWtLOvFB1BI1FVArd4-4XDGNL37K037EFH5q1PisvIxo8wH1XGh5t54paQshdNqDHiibiMAEUAs2ejJcJX2SC0491mpJkoKeyE7zsMYlw1lo6PaOqQSinGvz2tvu5UZ-_Wb_9RChfCXE5PdcKGZX-7ZL2Gj9GG5Mxfw6ahp7SDNgBBENLKVbuHH_IuvhdMw-UGBktpIVRJ_YdMWD_eCsK7um_hme58kxSipHTdBX-6Aw%26flowName%3DGeneralOAuthFlow%26as%3DS1444156125%253A1780809009518889%26client_id%3D30840045141-sf1kq6htob85ju38ql7ug34qm7ohg1a5.apps.googleusercontent.com%26requestPath%3D%252Fsignin%252Foauth%252Fconsent%23&app_domain=http%3A%2F%2Flocalhost%3A5173
