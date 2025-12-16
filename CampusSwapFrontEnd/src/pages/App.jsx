import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Header from "../components/Header.jsx";
import AdminHeader from "../components/AdminHeader.jsx";
import Footer from "../components/Footer.jsx";
import Home from "./Home.jsx";
import BrowsePage from "./BrowsePage.jsx";
import About from "./About.jsx";
import Contact from "./Contact.jsx";
import ListItem from "./ListItem.jsx";
import Login from "./Login.jsx";
import Signup from "./SignUp.jsx";   // ✅ Make sure the name matches your file (case-sensitive)
import Profile from "./Profile.jsx"; // ✅ Import the new profile page
import Address from "./Address.jsx";
import Payment from "./Payment.jsx";
import Cart from "./Cart.jsx";
import Orders from "./Orders.jsx";
import ProductDetail from "./ProductDetail.jsx";
import Conversations from "./Conversations.jsx";
import ProtectedAdmin from "../components/ProtectedAdmin";
import AdminDashboard from "./admin/AdminDashboard";
import AdminUsers from "./admin/AdminUsers";
import AdminProducts from "./admin/AdminProducts";
import AdminOrders from "./admin/AdminOrders";
import FAQs from "./FAQs";
import Terms from "./Terms";
import Privacy from "./Privacy";
import UniversityResources from "./UniversityResources";
import "../css/App.css";

const AppContent = () => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");

  return (
    <>
      {isAdmin ? <AdminHeader /> : <Header />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/browse" element={<BrowsePage />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/post" element={<ListItem />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/profile" element={<Profile />} /> {/* ✅ Added Profile route */}
          <Route path="/address" element={<Address />} />
          <Route path="/checkout" element={<Payment />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/messages" element={<Conversations />} />
          <Route path="/admin" element={<ProtectedAdmin><AdminDashboard/></ProtectedAdmin>} />
          <Route path="/admin/users" element={<ProtectedAdmin><AdminUsers/></ProtectedAdmin>} />
          <Route path="/admin/products" element={<ProtectedAdmin><AdminProducts/></ProtectedAdmin>} />
          <Route path="/admin/orders" element={<ProtectedAdmin><AdminOrders/></ProtectedAdmin>} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/faqs" element={<FAQs />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/resources" element={<UniversityResources />} />
        </Routes>
      </main>
      {!isAdmin && <Footer />}
    </>
  );
};

const App = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;
