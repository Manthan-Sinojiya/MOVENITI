import React, { useState, useEffect } from 'react';
import { Briefcase, MapPin, Clock, CheckCircle2, X, Send, MessageSquare } from 'lucide-react';
import toast from 'react-hot-toast';
import { getJobs } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { validateEmail, validatePhone } from '../utils/validation';
import CTASection from '../components/CTASection';

export default function CareersPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState(null);
  const [applySubmitted, setApplySubmitted] = useState(false);
  const [applicantForm, setApplicantForm] = useState({
    name: '',
    email: '',
    phone: '',
    experience: '',
    coverNote: ''
  });
  const { settings } = useAuth();

  useEffect(() => {
    getJobs()
      .then(res => {
        if (res.data.success) {
          setJobs(res.data.data);
        }
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const handleApplySubmit = (e) => {
    e.preventDefault();
    if (!validateEmail(applicantForm.email)) {
      toast.error('Please enter a valid email address.');
      return;
    }
    if (!validatePhone(applicantForm.phone)) {
      toast.error('Please enter a valid phone number (at least 7 digits).');
      return;
    }

    setApplySubmitted(true);
    toast.success(`Application received for ${selectedJob?.title || 'position'}!`);
    setTimeout(() => {
      setSelectedJob(null);
      setApplySubmitted(false);
      setApplicantForm({ name: '', email: '', phone: '', experience: '', coverNote: '' });
    }, 2500);
  };

  const handleWhatsAppApply = (jobTitle) => {
    const phone = (settings.whatsappNumber || "911204256430").replace(/[^0-9]/g, '');
    const message = encodeURIComponent(`Hello MOVENITI HR Team, I am interested in applying for the position of "${jobTitle}". Please let me know the application steps.`);
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  };

  return (
    <div className="pt-28 pb-20 bg-white min-h-screen">
      <div className="w-full px-[3px] mb-12 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-semibold uppercase tracking-wider mb-4">
          <Briefcase className="w-4 h-4 text-sky-600" />
          <span>Careers at MOVENITI</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Join Our Growing Team
        </h1>
        <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto mt-3">
          Explore career opportunities in Talent Acquisition, HR Consulting, Full-Stack Engineering, and Business Operations.
        </p>
      </div>

      <div className="w-full px-[3px] mb-16">
        {loading ? (
          <div className="space-y-6">
            {[1, 2].map(n => (
              <div key={n} className="h-44 rounded-2xl bg-slate-100 animate-pulse border border-slate-200" />
            ))}
          </div>
        ) : jobs.length === 0 ? (
          <div className="text-center py-16 bg-slate-50 rounded-2xl border border-slate-200">
            <p className="text-slate-600">No active job openings right now. Check back soon!</p>
          </div>
        ) : (
          <div className="space-y-6">
            {jobs.map((job) => (
              <div
                key={job._id || job.id}
                className="glass-card-light p-6 sm:p-8 rounded-2xl border border-slate-200 hover:border-sky-400 transition-all duration-300 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 group shadow-xs hover:shadow-xl"
              >
                <div className="space-y-3 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="px-2.5 py-1 rounded bg-sky-50 text-sky-800 font-semibold border border-sky-200">
                      {job.department}
                    </span>
                    <span className="flex items-center gap-1 text-slate-600 bg-slate-100 px-2.5 py-1 rounded border border-slate-200">
                      <MapPin className="w-3.5 h-3.5 text-sky-600" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1 text-slate-600 bg-slate-100 px-2.5 py-1 rounded border border-slate-200">
                      <Clock className="w-3.5 h-3.5 text-sky-600" />
                      {job.employmentType}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-sky-600 transition-colors">
                    {job.title}
                  </h3>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {job.description}
                  </p>

                  {job.skills && job.skills.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {job.skills.map((skill, sIdx) => (
                        <span key={sIdx} className="text-[11px] px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-700">
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto shrink-0 pt-4 md:pt-0 border-t md:border-t-0 border-slate-200">
                  <button
                    onClick={() => handleWhatsAppApply(job.title)}
                    className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-semibold flex items-center justify-center gap-1.5"
                  >
                    <MessageSquare className="w-4 h-4 text-emerald-600" />
                    <span>Apply via WhatsApp</span>
                  </button>

                  <button
                    onClick={() => setSelectedJob(job)}
                    className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-md"
                  >
                    Apply Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Application Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 relative shadow-2xl animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setSelectedJob(null)}
              className="absolute top-4 right-4 p-2 rounded-full text-slate-500 hover:text-slate-900 bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <span className="text-xs font-semibold text-sky-600 uppercase">Apply for Position</span>
              <h3 className="text-xl font-bold text-slate-900">{selectedJob.title}</h3>
              <p className="text-xs text-slate-500 mt-1">{selectedJob.department} • {selectedJob.location}</p>
            </div>

            {applySubmitted ? (
              <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto animate-bounce" />
                <h4 className="text-lg font-bold text-slate-900">Application Received!</h4>
                <p className="text-xs text-slate-600">
                  Thank you for submitting your application to MOVENITI HR. We will review your credentials shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={applicantForm.name}
                    onChange={e => setApplicantForm({ ...applicantForm, name: e.target.value })}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Email *</label>
                    <input
                      type="email"
                      required
                      value={applicantForm.email}
                      onChange={e => setApplicantForm({ ...applicantForm, email: e.target.value })}
                      placeholder="name@company.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-sky-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={applicantForm.phone}
                      onChange={e => setApplicantForm({ ...applicantForm, phone: e.target.value })}
                      placeholder="+91 9876543210"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-sky-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Years of Experience</label>
                  <input
                    type="text"
                    value={applicantForm.experience}
                    onChange={e => setApplicantForm({ ...applicantForm, experience: e.target.value })}
                    placeholder="e.g. 5 Years in React / Node"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Brief Cover Note</label>
                  <textarea
                    rows={3}
                    value={applicantForm.coverNote}
                    onChange={e => setApplicantForm({ ...applicantForm, coverNote: e.target.value })}
                    placeholder="Summarize your key skills and why you wish to join MOVENITI..."
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-sky-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-md flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Application</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      <CTASection />
    </div>
  );
}
