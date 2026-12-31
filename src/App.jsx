import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import Header from "./Shared/Header/Header";
import ServicesSection from "./pages/ServicesSection";
import Footer from "./Shared/footer";
import WindowCleaning from "./pages/WindowCleaning/WindowCleaning";
import Signup from "./pages/Signup/Signup";
import HowItWork from "./pages/HowItWork/HowItWork";
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";
import Subscription from "./pages/Subscription/Subscription";
import AuthSignUp from "./Pages/Auth/SignUp";
import Login from "./Pages/Auth/Login";
import NewPassword from "./Pages/Auth/NewPassword";
import UserProfile from "./Components/Auth/UserProfile/UserProfile";
import News from "./pages/News/News";
import NewsDetails from "./pages/NewsDetails/NewsDetails";
import Dashboard from "./pages/Dashboard/Dashboard";

import MyJobProjects from "./Dashboard/MyJobProjects(msg-counter)";
import MyJobProjectOverview from "./Dashboard/MyJobProjectOverview";
import MyJobProjectProposal from "./Dashboard/MyJobProjectProposal";
import MyJobProjectMessage from "./Dashboard/MyJobProjectMessage";
import NewsSection from "./Components/NewsSection/NewsSection";
import FaqSection from "./Components/FaqSection/FaqSection";
import PostJobBanner from "./Components/PostJobBanner/PostJobBanner";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Home />
              <ServicesSection />
              <PostJobBanner/>
              <HowItWork />
              <FaqSection />
              <NewsSection />
              
            </>
          }
        />
        <Route path="/news" element={<News />} />
        <Route path="/details" element={<NewsDetails />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/windowcleaning" element={<WindowCleaning />} />
        <Route path="/subscription" element={<Subscription />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/aboutus" element={<About />} />
        <Route path="/contactus" element={<Contact />} />
        <Route path="/usersignup" element={<AuthSignUp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/new-password" element={<NewPassword />} />
        <Route path="/profile" element={<UserProfile />} />
        <Route path="/jobproject" element={<MyJobProjects />} />
        <Route path="/jobprojectoverview" element={<MyJobProjectOverview />} />
        <Route path="/jobproposaltab" element={<MyJobProjectProposal />} />
        <Route path="/jobmsgproposal" element={<MyJobProjectMessage />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;