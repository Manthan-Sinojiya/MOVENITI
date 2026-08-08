import React, { createContext, useContext, useState, useEffect } from 'react';
import { adminLogin as loginApi, getAdminProfile, getSettings } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [adminUser, setAdminUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('moveniti_admin_token') || null);
  const [loading, setLoading] = useState(true);
  const [settings, setSettings] = useState({
    companyName: "MOVENITI",
    tagline: "Talent Acquisition | Staffing | Training & Development | Technology Solutions",
    registrationNo: "UDYAM-UP-28-0233774",
    phone: "+91 1204256430",
    whatsappNumber: "911204256430",
    whatsappDefaultMsg: "Hello MOVENITI, I would like to inquire about your corporate services.",
    email: "Info@Moveniti.com",
    officeAddress: "C-405, Earthcon Sanskriti, Sector-01, Greater Noida (W), Uttar Pradesh, 201306",
    heroTitle: "Building Teams. Enabling Growth. Driving Digital Transformation.",
    heroSubtitle: "MOVENITI delivers recruitment, staffing, training and technology solutions that help organizations build stronger teams and operate smarter.",
    aboutDescription: "We are a team of experienced professionals with strong business acumen and a proven track record of excellence in Talent Acquisition for over 12 years. We specialize in delivering comprehensive recruitment and workforce solutions, including Permanent Staffing, Temporary Staffing, Contract Staffing, and Project-Based Hiring, helping organizations build skilled and high-performing teams across diverse industries.\n\nBeyond recruitment, our expertise extends to Training & Development, enabling organizations to enhance employee capabilities and drive business growth. We also provide innovative technology solutions, including Web Development, IT Product Development, and Document Management System (DMS) solutions, helping businesses streamline operations, improve productivity, and accelerate digital transformation.\n\nWith a commitment to quality, integrity, and client satisfaction, we strive to become a trusted strategic partner by delivering customized solutions that empower businesses and professionals to achieve long-term success.",
    stats: [
      { label: "Talent Acquisition Experience", value: "12+", suffix: "Years" },
      { label: "Organizations Catered", value: "19+", suffix: "Clients" },
      { label: "Core Services Delivered", value: "7+", suffix: "Solutions" },
      { label: "Technology Products", value: "6+", suffix: "Platforms" }
    ]
  });

  const fetchSettings = async () => {
    try {
      const res = await getSettings();
      if (res.data && res.data.data) {
        setSettings(prev => ({ ...prev, ...res.data.data }));
      }
    } catch {
      console.warn("Could not fetch latest website settings, using defaults.");
    }
  };

  useEffect(() => {
    fetchSettings();
    if (token) {
      getAdminProfile()
        .then(res => {
          if (res.data.success) {
            setAdminUser(res.data.user);
          } else {
            logout();
          }
        })
        .catch(() => logout())
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [token]);

  const login = async (email, password) => {
    try {
      const res = await loginApi({ email, password });
      if (res.data.success) {
        const { token: jwtToken, user } = res.data;
        localStorage.setItem('moveniti_admin_token', jwtToken);
        setToken(jwtToken);
        setAdminUser(user);
        return { success: true };
      }
      return { success: false, message: res.data.message || 'Login failed' };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || 'Server connection error during login'
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('moveniti_admin_token');
    setToken(null);
    setAdminUser(null);
  };

  return (
    <AuthContext.Provider value={{
      adminUser,
      token,
      isAuthenticated: !!token || !!adminUser,
      loading,
      login,
      logout,
      settings,
      setSettings,
      refreshSettings: fetchSettings
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
