import React, { useState } from 'react';
import { MapPin, Phone, Mail, MessageSquare, Send, CheckCircle2, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import { submitEnquiry } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { validateEmail, validatePhone } from '../utils/validation';

export default function ContactPage() {
  const { settings } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    service: 'Talent Acquisition',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const servicesOptions = [
    'Talent Acquisition',
    'Contractual Staffing',
    'Training & Development',
    'Train & Deployment',
    'NATS / NAPS Solutions',
    'Web Development',
    'Real Estate Classifieds Portal',
    'Task Manager Product',
    'Hospital Management System',
    'LMS Platform',
    'CRM & Lead Manager',
    'Ticket Manager',
    'Retail Manager POS',
    'General Inquiry'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateEmail(formData.email)) {
      toast.error('Please enter a valid email address.');
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!validatePhone(formData.phone)) {
      toast.error('Please enter a valid phone number (at least 7 digits).');
      setErrorMsg('Please enter a valid phone number.');
      return;
    }

    setSubmitting(true);
    setSuccessMsg('');
    setErrorMsg('');

    try {
      const res = await submitEnquiry(formData);
      if (res.data.success) {
        const msg = res.data.message || 'Enquiry submitted successfully! Our team will contact you shortly.';
        setSuccessMsg(msg);
        toast.success(msg);
        setFormData({
          name: '',
          company: '',
          email: '',
          phone: '',
          service: 'Talent Acquisition',
          message: ''
        });
      } else {
        const msg = res.data.message || 'Failed to submit enquiry.';
        setErrorMsg(msg);
        toast.error(msg);
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Server connection error. Please try again.';
      setErrorMsg(msg);
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const handleWhatsAppDirect = () => {
    const phoneNum = (settings.whatsappNumber || "911204256430").replace(/[^0-9]/g, '');
    const text = encodeURIComponent(
      `Hello MOVENITI,\nName: ${formData.name || 'Inquirer'}\nCompany: ${formData.company || 'N/A'}\nEmail: ${formData.email || 'N/A'}\nService: ${formData.service}\nMessage: ${formData.message || 'Interested in your services.'}`
    );
    window.open(`https://wa.me/${phoneNum}?text=${text}`, '_blank');
  };

  return (
    <div className="pt-28 pb-20 bg-white min-h-screen">
      
      {/* Header Banner */}
      <div className="w-full px-[3px] mb-12 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-semibold uppercase tracking-wider mb-4">
          <MessageSquare className="w-4 h-4 text-sky-600" />
          <span>Get In Touch</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Connect With MOVENITI Experts
        </h1>
        <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto mt-3">
          We are ready to discuss your staffing, recruitment, training, or enterprise technology requirements.
        </p>
      </div>

      <div className="w-full px-[3px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Office Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="glass-card-light p-8 rounded-3xl border border-slate-200 space-y-6">
              <h3 className="text-2xl font-extrabold text-slate-900 border-b border-slate-200 pb-4">
                Corporate Office
              </h3>

              <div className="space-y-5 text-sm">
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 text-sky-600 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Office Address</h4>
                    <p className="text-slate-600 text-xs leading-relaxed">
                      {settings.officeAddress || 'C-405, Earthcon Sanskriti, Sector-01, Greater Noida (W), Uttar Pradesh, 201306'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 text-sky-600 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Telephone</h4>
                    <p className="text-slate-600 text-xs font-mono">
                      <a href={`tel:${settings.phone}`} className="hover:text-sky-600">{settings.phone || '+91 1204256430'}</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 text-sky-600 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Official Emails</h4>
                    <p className="text-slate-600 text-xs font-mono">
                      <a href={`mailto:${settings.email}`} className="hover:text-sky-600">{settings.email || 'Info@Moveniti.com'}</a>
                    </p>
                    {settings.secondaryEmail && (
                      <p className="text-slate-500 text-xs font-mono mt-0.5">
                        <a href={`mailto:${settings.secondaryEmail}`} className="hover:text-sky-600">{settings.secondaryEmail}</a>
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 text-sky-600 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Registration</h4>
                    <p className="text-slate-600 text-xs font-mono">
                      {settings.registrationNo || 'UDYAM-UP-28-0233774'}
                    </p>
                  </div>
                </div>

              </div>

              {/* Quick WhatsApp Action Box */}
              <div className="pt-4 border-t border-slate-200">
                <button
                  onClick={handleWhatsAppDirect}
                  className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send Enquiry directly on WhatsApp</span>
                </button>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-card-light p-8 sm:p-10 rounded-3xl border border-slate-200 space-y-6">
              
              <div>
                <h3 className="text-2xl font-extrabold text-slate-900">Send Us a Direct Message</h3>
                <p className="text-slate-600 text-xs sm:text-sm mt-1">
                  Fill out the corporate inquiry form below. Our response time is typically within 2 business hours.
                </p>
              </div>

              {successMsg && (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600" />
                  <span>{successMsg}</span>
                </div>
              )}

              {errorMsg && (
                <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs">
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Rajesh Kumar"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-sky-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">Company / Organization</label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={e => setFormData({ ...formData, company: e.target.value })}
                      placeholder="e.g. Global Tech Pvt Ltd"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-sky-500 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-sky-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 9876543210"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-sky-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Service / Solution Interested In *</label>
                  <select
                    value={formData.service}
                    onChange={e => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-sky-500 transition-colors"
                  >
                    {servicesOptions.map((opt, i) => (
                      <option key={i} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Detailed Message *</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your staffing requirements, headcount, skill set or software project details..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-sky-500 transition-colors"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-md flex items-center justify-center gap-2 transition-all"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? 'Sending...' : 'Send Enquiry'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsAppDirect}
                    className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 font-bold text-xs flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4 text-emerald-600" />
                    <span>Send on WhatsApp</span>
                  </button>
                </div>

              </form>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
