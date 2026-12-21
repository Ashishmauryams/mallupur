import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router";

import ProtectedRoute from "./ProtectedRoute";
import { useAuth } from "../contextApi/AuthContext.jsx";
import ScrollToTop from "../ScrollToTop/ScrollToTop.jsx";
import Loading from "../mallupurVillage/loader/Loading.jsx";



// Lazy loaded pages
const Front = lazy(() => import("../mallupurVillage/fontPage/Front"));
const Login = lazy(() => import("../mallupurVillage/loginsign/Login"));
const AppLayout = lazy(() => import("../mallupurVillage/layout/AppLayout"));
const AboutVillage = lazy(() => import("../mallupurVillage/about/AboutVillage"));
const Complaint = lazy(() => import('../mallupurVillage/complaint/Complaint.jsx'));
const Contact = lazy(() => import('../mallupurVillage/contact/Contact.jsx'));
const RegisterComplaint = lazy(() => import('../mallupurVillage/complaint/RegisterComplaint/RegisterComplaint.jsx'));
const ComplaintList = lazy(() => import('../mallupurVillage/complaint/complaintList/ComplaintList.jsx'));
const ComplaintDetails = lazy(() => import('../mallupurVillage/complaint/ComplaintDetails/ComplaintDetail.jsx'));
const Profile = lazy(() => import('../mallupurVillage/profile/Profile.jsx'));
const EditProfile = lazy(() => import('../mallupurVillage/profile/EditProfile.jsx'));
const CreateVillageProject = lazy(() => import('../mallupurVillage/villageProject/CreateVillageProject/CreateVillageProject.jsx'));
const VillageProjects = lazy(() => import('../mallupurVillage/project/VillageProjects.jsx'));
const VillageProjectList = lazy(() => import('../mallupurVillage/project/VillageProjectList/VillageProjectList.jsx'));
const VillageProjectDetails = lazy(() => import('../mallupurVillage/project/VillageProjectDetails/VillageProjectDetails.jsx'));
const ForgotPassword = lazy(() => import('../mallupurVillage/ForgotPassword/ForgotPassword.jsx'));
const UserList = lazy(() => import('../mallupurVillage/user/UserList.jsx'));
const UserDetails = lazy(() => import('../mallupurVillage/user/UserDetail/UserDetails.jsx'));
const NotFoundGlobal = lazy(() => import('../mallupurVillage/NotFoundGlobal/NotFoundGlobal.jsx'));
const ImpLink = lazy(() => import('../mallupurVillage/importantLink/ImpLink.jsx'));
const Dashboard = lazy(() => import('../mallupurVillage/dashboard/Dashboard.jsx'));
const NewsPage = lazy(() => import('../mallupurVillage/NewsPage/NewsPage.jsx'));
const CreateNews = lazy(() => import('../mallupurVillage/NewsPage/CreateNews.jsx'));
const AiUsageDashboard = lazy(() => import('../mallupurVillage/AiUsageDashboard/AiUsageDashboard.jsx'));
const NewsDetails = lazy(() => import('../mallupurVillage/NewsPage/NewsDetails/NewsDetails.jsx'));



const AppRoutes = () => {
    const { user } = useAuth();
    const role = user?.role;

    return (
        <BrowserRouter>
            <ScrollToTop />
            <Suspense fallback={<Loading borderColor="#000000" />}>
                <Routes>

                    {/* Public Routes */}
                    <Route path="/" element={<Front />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/forgotPassword" element={<ForgotPassword />} />

                    {/* Protected Routes */}
                    <Route element={<ProtectedRoute />}>
                        <Route element={<AppLayout />}>
                            <Route path="/home" element={<Dashboard />} />


                            <Route path="/services/complaint" element={<Complaint />} />
                            <Route path="/services/complaint/create" element={<RegisterComplaint />} />
                            <Route path="/services/complaint/update/:id" element={role === "ADMIN" && <RegisterComplaint />} />
                            <Route path="/services/complaint/my" element={<ComplaintList />} />
                            <Route path="/services/complaint/details/:id" element={<ComplaintDetails />} />


                            <Route path="/profile" element={<Profile />} />
                            <Route path="/profile/edit" element={<EditProfile />} />

                            <Route path="/project/create" element={role === "ADMIN" && <CreateVillageProject />} />
                            <Route path="/project" element={<VillageProjects />} />
                            <Route path="/project/all" element={<VillageProjectList />} />
                            <Route path="/project/Details/:id" element={<VillageProjectDetails />} />
                            <Route path="/project/update/:id" element={role === "ADMIN" && <CreateVillageProject />} />

                            <Route path="/users" element={role === "ADMIN" && <UserList />} />
                            <Route path="/users/details/:id" element={role === "ADMIN" && <UserDetails />} />

                            <Route path="/aiDashboard" element={role === "ADMIN" && <AiUsageDashboard />} />


                            <Route path="/schemes/links" element={<ImpLink />} />


                            <Route path="/news" element={<NewsPage />} />
                            <Route path="/news/create" element={role === "ADMIN" && <CreateNews />} />
                            <Route path="/news/edit/:id" element={role === "ADMIN" && <CreateNews />} />
                            <Route path="/news/details/:id" element={<NewsDetails />} />


                            <Route path="/about" element={<AboutVillage />} />
                            <Route path="/contact" element={<Contact />} />
                        </Route>

                        {/* Invalid URL */}

                        <Route path="*" element={<NotFoundGlobal />} />
                    </Route>

                </Routes>
            </Suspense>
        </BrowserRouter>
    );
};

export default AppRoutes;