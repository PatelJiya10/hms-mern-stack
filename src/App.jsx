import { Toaster } from "react-hot-toast"
import { Route, Routes } from "react-router-dom"
import Auth from "./pages/auth/Auth"
import AdminLayout from "./components/admin/AdminLayout"
import StudentLayout from "./components/student/StudentLayout"
import AddStudent from "./pages/admin/AddStudent"
import ShowComplain from "./pages/admin/ShowComplain"
import EditComplain from "./pages/admin/EditComplain"
import AddWorker from "./pages/admin/AddWorker"
import RegisterForm from "./pages/student/RegisterForm"
import CreateComplain from "./pages/student/CreateComplain"
import ShowComplainStudent from "./pages/student/ShowComplainStudent"

const App = () => {
  
  return (
    <>
      <Toaster position="top-center"/>
      <Routes>
        <Route path="/login" element={<Auth />}/>
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="addstudent" element={<AddStudent />}/>
          <Route path="showcomplain" element={<ShowComplain />}/>
          <Route path="editcomplain" element={<EditComplain />}/>
          <Route path="addworker" element={<AddWorker />}/>
        </Route>
        <Route path="/student" element={<StudentLayout />}>
          <Route path="register" element={<RegisterForm />}/>
          <Route path="createcomplain" element={<CreateComplain />}/>
          <Route path="createcomplain" element={<ShowComplainStudent />}/>
        </Route>
      </Routes>
    </>
  )
}

export default App