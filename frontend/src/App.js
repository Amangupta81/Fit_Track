import AppLayout from "./layout/AppLayout";
import { Navigate, Route, Routes } from "react-router-dom";
import Intro from "./pages/Intro";
import Login from "./pages/Login";
import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { SET_USER } from "./redux/user/actions";
// import Error from "./pages/Error";
import Logout from "./pages/Logout";
import { serverEndpoint } from "./config/config";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Spinner from "./components/Spinner";
import Calculate from "./pages/Calculate";
import SleepTracker from "./pages/SleepTracker";
import NutritionTracker from "./pages/NutritionTracker";
import MyStats from "./pages/MyStats";
import WorkoutTracker from "./pages/WorkoutTracker";

function App() {
  const userDetails = useSelector((state) => state.userDetails);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  const attemptToRefreshToken=async()=>{
    try{
      const response=await axios.post(`${serverEndpoint}/auth/refresh-token`,{},{
        withCredentials:true
      })
      dispatch({
        type:SET_USER,
        payload:response.data.userDetails
      })
    }catch(error){
      console.log(error);
    }
  }
  const isUserLoggedIn = async () => {
    try {
      const response = await axios.post(`${serverEndpoint}/auth/is-user-logged-in`, {}, {
        withCredentials: true
      });
      // updateUserDetails(response.data.userDetails);
      dispatch({
        type: SET_USER,
        payload: response.data.userDetails
      });
    } catch (error) {
      if(error.response?.status===401){
        console.log('Token expired, attempting to refresh');
        await attemptToRefreshToken();
      }else{
        console.log('User not loggedin', error);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    isUserLoggedIn();
  }, []);

  if (loading) {
    return <Spinner />;
  }
  return (
    <div className="App">
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Intro />} />
      </Route>
      <Route path="/login" element={userDetails ?
        <Navigate to='/home' /> :
          <Login />
      } />
      <Route path="/register" element={userDetails ?
        <Navigate to='/home' /> :
          <Register />
      }/>
      <Route path="/home" element={
        userDetails ? (
            <Home/>
        ) : (
          <Navigate to="/login" />
        )
      } />
      <Route path="/sleeptracker"element={userDetails ? <SleepTracker /> : <Navigate to="/login" />}/>
      <Route path="/workouttracker"element={userDetails ? <WorkoutTracker /> : <Navigate to="/login" />}/>
      <Route path="/calculate"element={userDetails ? <Calculate /> : <Navigate to="/login" />}/>
      <Route path="/nutrition" element={userDetails ? <NutritionTracker /> : <Navigate to="/login" />}/>
      <Route path="/mystats" element={userDetails ? <MyStats /> : <Navigate to="/login" />}/>
      <Route path="/logout" element={userDetails ? <Logout /> :<Navigate to="/login" />} />
    </Routes>
    </div>
  );
}

export default App;
