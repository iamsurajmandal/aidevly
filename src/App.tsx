import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import CourseDetail from "./pages/CourseDetail";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import DashboardLayout from "./components/DashboardLayout";
import Overview from "./pages/admin/Overview";
import CoursesAdmin from "./pages/admin/CoursesAdmin";
import InterviewSchedulePage from "./pages/InterviewSchedule.tsx";
import InterviewSimulator from "./pages/InterviewSimulator.tsx";

function App() {
    return (
        <>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/course/:id" element={<CourseDetail />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/interview-schedule" element={<InterviewSchedulePage />} />
                <Route path="/interview-simulator" element={<InterviewSimulator />} />

                {/* Admin routes */}
                <Route path="/admin" element={
                    <DashboardLayout>
                        <Overview />
                    </DashboardLayout>
                } />
                <Route path="/admin/courses" element={
                    <DashboardLayout>
                        <CoursesAdmin />
                    </DashboardLayout>
                } />
            </Routes>
        </>
    );
}

export default App;
