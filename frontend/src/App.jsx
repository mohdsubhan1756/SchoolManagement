import React, { createContext, useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Register from './pages/Register';
import Public from './pages/Public';
import Login from './pages/Login';
import Menu from './components/Menu';
import { Toaster } from 'react-hot-toast';
import PrincipalDashboard from './principal/PrincipalDashboard';
import TeacherDashboard from './teacher/TeacherDashboard';
import AccountantDashboard from './accountant/AccountantDashboad';
import StudentDashboard from './student/StudentDashboard';
import './stylesheets/App.css';
import Profile from './pages/Profile';
import Unauthorized from './pages/Unauthorized';
import axios from 'axios';
import ProtectedRoutes from './utils/ProtectedRoutes';
import GeneralProtectedRoutes from './utils/GeneralProtectedRoutes';
import Dashboard from './pages/Dashboard';
import Notlogin from './pages/Notlogin';
import StudentAttendance from './teacher/StudentAttendance';
import StudentMarks from './teacher/StudentMarks';
import Report from './student/Report';
import Attendance from './student/Attendance';
import PrincipalAnnounce from './principal/PrincipalAnnounce';
import TeacherViewAnnouncements from './teacher/TeacherViewAnnouncements';
import StudentViewAnnouncements from './student/StudentViewAnnouncements';
import Assignments from './teacher/Assignments';
import StudentViewAssignments from './student/StudentViewAssignments';
import AllTeachers from './principal/AllTeachers';
import Class from './principal/components/Class';
import SchoolPhases from './principal/SchoolPhases';
// import StudentsFees from './principal/StudentsFees';
// import ResultPhase from './principal/components/ResultPhase';
import MakeRemarks from './common/MakeRemarks';
import MyRemarks from './student/MyRemarks';
import ClassesList from './components/ClassesList';
import ClassAnnouncement from './teacher/ClassAnnouncement';
import Schedule from './principal/Schedule';
import ManageFees from './accountant/StudentFees';
import StudentFees from './student/StudentFees';
// import ExamPhase from './principal/components/ExamPhase';
import Phases from './principal/components/Phases'
import ManageSchool from './principal/ManageSchool';
import UpdateStudent from './principal/UpdateStudent';
import TerminateStudent from './principal/TerminateStudent';
import UpdateTeacher from './principal/UpdateTeacher';
import TerminateTeacher from './principal/TerminateTeacher';
import UpdateAccountant from './principal/UpdateAccountant';
import TerminateAccountant from './principal/TerminateAccountant';
// import ManageAcademicYear from './principal/ManageAcademicYear';
import ManageStudents from './principal/ManageStudents';
import ManageTeachers from './principal/ManageTeachers';
import ManageAccountants from './principal/ManageAccountants';
import ManageClass from './teacher/ManageClass';
import AccountantManageSchool from './accountant/AccountantManageSchool';
import UpdateAttendance from './components/UpdateAttendance';
import UpdateStudentMarks from './components/UpdateStudentMarks'
import MyMadeRemarks from './common/MyMadeRemarks';
import MyMadeAnnouncements from './common/MyMadeAnnouncements';
import MyMadeAssignments from './teacher/MyMadeAssignments';


export const userContext = createContext();

const App = () => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(null);

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get('http://localhost:3000/auth/getuser', { withCredentials: true });
        if (!response.data.success) {
          setIsAuthenticated(false);
          return;
        }
        setUser(response.data.user);
        setIsAuthenticated(true);
        setLoading(false)
      } catch (error) {
        console.error('Error fetching user:', error);
        setIsAuthenticated(false);
        // setLoading(true)
      }
    };

    fetchUser();
  }, []);

  // if (loading) {
  //   return <h1>Loading...</h1>
  // }

  return (
    <userContext.Provider value={{ user, setUser, isAuthenticated, setIsAuthenticated }}>
      <BrowserRouter>
        <Menu key={isAuthenticated} />
        <Routes>
          {/* Common Routes */}
          <Route path="/" element={<Public />} />
          <Route path="/login" element={<Login />} />
          <Route path="/unauthorized" element={<Unauthorized />} />
          <Route path="/notlogin" element={<Notlogin />} />
          <Route path="/register" element={<Register />} />

          {/* Principal Routes */}
          <Route element={<ProtectedRoutes role="principal" />}>
            <Route path="/principal-dashboard" element={<PrincipalDashboard />} />
            <Route path="/principal-announce" element={<PrincipalAnnounce />} />

            <Route path="/schedule" element={<Schedule />} />

            <Route path="/students-results" element={<ClassesList />} />

            <Route path="/student-attendance" element={<ClassesList />} />

            <Route path="/school-phases" element={<SchoolPhases />} />
            <Route path="/result-phase" element={<Phases type="result" />} />
            <Route path="/exam-phase" element={<Phases type="exam" />} />

            <Route path="/manage-school" element={<ManageSchool />} />

            <Route path="/manage-students" element={<ManageStudents />} />
            <Route path="/update-student" element={<UpdateStudent />} />
            <Route path="/terminate-student" element={<TerminateStudent />} />

            <Route path="/manage-teachers" element={<ManageTeachers />} />
            <Route path="/update-teacher" element={<UpdateTeacher />} />
            <Route path="/terminate-teacher" element={<TerminateTeacher />} />

            <Route path="/manage-accountant" element={<ManageAccountants />} />
            <Route path="/update-accountant" element={<UpdateAccountant />} />
            <Route path="/terminate-accountant" element={<TerminateAccountant />} />

            {/* <Route path="/principal-announcements" element={<PrincipalMadeAnnouncements />} /> */}

            {/* <Route path="/manage-academic-year" element={<ManageAcademicYear />} /> */}

          </Route>

          {/* Teacher Routes */}
          <Route element={<ProtectedRoutes role="teacher" />}>
            <Route path="/teacher-dashboard" element={<TeacherDashboard />} />
            <Route path="/sattendance" element={<StudentAttendance />} />
            <Route path="/upload-student-marks" element={<StudentMarks />} />
            <Route path="/tviewannouncements" element={<TeacherViewAnnouncements />} />
            <Route path="/assignments" element={<Assignments />} />
            <Route path="/class-announcement" element={<ClassAnnouncement />} />
            <Route path="/manage-class" element={<ManageClass />} />
            <Route path="/my-made-assignments" element={<MyMadeAssignments />} />
            <Route path="/" element={<MyMadeAssignments />} />
          </Route>

          {/* Student Routes */}
          <Route element={<ProtectedRoutes role="student" />}>
            <Route path="/student-dashboard" element={<StudentDashboard />} />
            <Route path="/sviewannouncements" element={<StudentViewAnnouncements />} />
            <Route path="/sviewassignments" element={<StudentViewAssignments />} />
            <Route path="/myremarks" element={<MyRemarks />} />
            <Route path="/my-fees" element={<StudentFees />} />
          </Route>

          {/* Accountant Routes */}
          <Route element={<ProtectedRoutes role="accountant" />}>
            <Route path="/accountant-dashboard" element={<AccountantDashboard />} />
            <Route path="/student-fees" element={<ManageFees />} />
            <Route path="/accountant-manage-school" element={<AccountantManageSchool />} />
          </Route>

          {/* Common Routes for Authenticated Users */}
          <Route element={<GeneralProtectedRoutes />}>
            <Route path="/students-fees" element={<ClassesList />} />

            <Route path="/allteachers" element={<AllTeachers />} />

            <Route path="/allstudents" element={<ClassesList />} />

            <Route path="/report/:id" element={<Report />} />
            <Route path="/profile/:id" element={<Profile />} />
            <Route path="/dash" element={<Dashboard />} />

            <Route path="/attendance/:id" element={<Attendance />} />

            <Route path="/update/student-attendance" element={<UpdateAttendance />} />
            <Route path="/update/student-marks" element={<UpdateStudentMarks />} />

            <Route path="/fees/:id" element={<StudentFees />} />

            <Route path="/students-results/:clas" element={<Class type="result" />} />
            <Route path="/allstudents/:clas" element={<Class type="profile" />} />
            <Route path="/student-attendance/:clas" element={<Class type="attendance" />} />
            <Route path="/students-fees/:clas" element={<Class type="fees" />} />

            <Route path="/mymaderemarks" element={<MyMadeRemarks />} />
            <Route path="/my-made-announcements" element={<MyMadeAnnouncements />} />

            <Route path="/make-remark" element={<MakeRemarks />} />

          </Route>
        </Routes>
        <Toaster />
      </BrowserRouter>
    </userContext.Provider>
  );
};

export default App;
