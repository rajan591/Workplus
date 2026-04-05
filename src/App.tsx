/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  ArrowRight, 
  CheckCircle2, 
  ChevronRight, 
  FileText, 
  Globe, 
  Headphones, 
  Mail, 
  MapPin, 
  MessageSquare, 
  Phone, 
  Plane, 
  PlayCircle, 
  ShieldCheck, 
  Users 
} from "lucide-react";
import { useState } from "react";

const destinations = [
  {
    id: 1,
    name: "Poland",
    category: "Europe Opportunity",
    description: "Manufacturing & Logistics specialized work permits with high conversion rates.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCUDAtVuJu2s-EEHXbwQDs9_m_3po9hHYMFPSW4YN5jN9maP1leM_VU7lUpJ7EAcJeDNmjha6zW9zcUNR6pi7iu-WW4HWHvxcyZThlshEbeeyBQEMwrVkpyX-Cgq0D9AFRoaC11NUn4KHkJmcDxqxSt2UP-bE5N4KCte8dk3C9YHuBdFwI45BPzCuwG1Q0tqzA6fNO9tUSWkFZp9DXeqbQA4bg5ZTDnVSudkKWtMJcpnToyM8ShT_GtnoJPPxPqq5ZqLJsiiVCeKDU",
    span: "md:col-span-7"
  },
  {
    id: 2,
    name: "Japan",
    category: "SSW Program",
    description: "Skilled worker paths for nursing care and hospitality with linguistic training.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCRX_LQhVHzX_RdtJC5QxZwwC--qDPR3CPQsJVRrT19x8IE8BqnIWvV5o-g4C0TFqJVMNSxaVFVrNFB5D-XLIN-jrgSxO5WBz7H7U1V1aYUrgals3WK-6TcVze5B4lsCXove7sNPkWIr_txgZHnERYtcS2qdYMwBCelTVISv-exVsGSj-PbAfigD7iQ321baMINSfjuq1YLlkVS-E3J2AdWpVpoehY1Ih1RPPx9MgnVyCQheOLvbRkND8N57Elb5rWJewE-8Rvtgtc",
    span: "md:col-span-5"
  },
  {
    id: 3,
    name: "Croatia",
    category: "Construction Focus",
    description: "Infrastructure development roles with guaranteed safety standards.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDgW-qSD0xgrMRE8_sD3dHJG1mFu_NrZXDJxtl6WmOZSLrlW5ZcPpDwp7cjV3JAv1_yF97piEoDl8o59adA0yA9VNNPCgS8XwQNsdH3HjmXOuQbb2-Gy-CuZKFhxkqeIkru2m1oITcndPIIv4r2Cu2e_wTRjUa3c-sdDeHimVK86x6fq6ZjEHn0nS6G3BzqwlwWbVzyM4IXxM7ZhP2EDjtk123OSIvr7EnHbrCVxMBpfBJ23omfyAPRbvuZAZffdn8HQnlf9B6vBYo",
    span: "md:col-span-5"
  },
  {
    id: 4,
    name: "UAE",
    category: "Gulf Prestige",
    description: "Luxury hospitality and elite security roles in world-class environments.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA0tXun6XLU5BTPihVYbUD3RI7tq1AD1R4hrD1SLN2Mx0FHn2bZFToms77keuJdPkJE4lY5_iyREIuHdMjOFe1tAs_KH6LCkPJ6ZsYx1iGvD-Yo8_iCAkdPmyJlLhS-ezW3QZej9Tx_8Eni3kpcHNVqprJa7-66JrlxqAOP_XWrvCUQc3dIIgBIBpSrOVe-WNVucvmEtAxyLCmcAxVSHzANHgGLJQXWuriNs-Um2PXSzRr7QYGo9Gl2AdSfCI5boOViOx4Z3AdcgVY",
    span: "md:col-span-7"
  }
];

const jobs = [
  {
    id: 1,
    title: "Construction Specialist",
    location: "Zagreb, Croatia",
    salary: "€950 - €1,200 / Month",
    openings: "45 Openings",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCQbEgC3z5E4mAGUuJRqbJmoPXflxQi48mDfh_Y0CBikUqED5xelKgZJePMpYs16SaY7crk9PeyhUdUDR7PCYndC_R-a7HigNkew5T2ruuLlUSSG8T_yi_sCs3dufBhTzSWN5OjY-SpaBkGVSbuCP4G4lyjmLFCm1U3DgrHgEzOEpAX7b_3NNcgHeFGNRFSGUnaOfJQdoMmw9ekOWotUN3dUx_1_TM7R0ltwPmphHFiMtkjfAC-VkZn4Wd12annE6WzB-jJ3k_L-g4"
  },
  {
    id: 2,
    title: "Healthcare Specialist",
    location: "Warsaw, Poland",
    salary: "€1,100 - €1,400 / Month",
    openings: "12 Openings",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBrmjvUJQiCwyqMoExtG6FnSNeOdTdnTZOKJ62Sz79OchhFGeHvp5cyyW9pRy-FKAvaYUsHCSxtrDOT383U37SUC9yjxJY1XvlcdOiQx5jmcrrqYaTz7Jf0Z6qnSuvJdV1hu6OhGIkafDlG0N44oLSd0q_9Jx2YoDaQtugXYOjkI3BVlvwewochC1_zFRnv_JIK5CsHRm9UTt4ZamcM-C-ZQToQpFu2au5pNpc2jCxaO2-J1zu69HzI10lYqWkg6h9_cIovEjx4zio"
  },
  {
    id: 3,
    title: "Hospitality Professional",
    location: "Dubai, UAE",
    salary: "AED 2,500 - 3,500 / Month",
    openings: "100+ Openings",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBZlIkD-aRNN99E3I24cNwAtiOB7SQin01F1N8P0NandIPUmW9MHcL37J7QJSaF42dAd0hwmP8mww8e7IujOFXxhK5qS9KCkaUq1owlcSpXjjyvmuXJmMexFmB23w17z5xZe-8lCczXHlpK3CC_i_7zJidGeLQ9jCsvwltsUXzPbWFCW73jP1Rj-AVXJausET9UetfUAxbwZkaAZl7kFoh01yvLlz5VcPBIYTyevvnKvHykmkUKqLONoWsjrZjtZ0CAfxjmUxTPPwY"
  }
];

const testimonials = [
  {
    id: 1,
    name: "Rajesh K.",
    role: "Chef, Poland",
    quote: "The mock interview session was the game-changer. Workplus Nepal made the visa process feel like a walk in the park.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDf0tHclG3j7pSPZTyrKOe3PMgufYEdSEm6Vwe2H7SE4T4t8zsO1K-yzW_xUiOeHEFKo9jGtLb5-SIku9G31XzQ108JXoV5D7Bxw6wtf4pWZwNgcys2CFu_guNoLb9Ckt4wtAr3TKDFSLtPqyx0pW8MiPUvD_jPe8enxVWbAFuGKd0vsaGAHztbkEEafBtnO8QCcRzYqeYhYvcEYHieZk7UqufT1Z1MTLdvopk9Wh9UqB3cHaNfWQ1U1pKcqQX7CdmrO-o-kWJTHX0"
  },
  {
    id: 2,
    name: "Sita G.",
    role: "Security Lead, UAE",
    quote: "Transparency was my biggest concern. Workplus provided every detail about the labor permit and contract upfront.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB2Qm5R5JZpfDfFxtWCoZXr_wpTE7hOgJ0k7NfaJ_wNgtozcJ8OGgYVoWbGyA_QfEnnt3WiVAwTkd777AAnTEaLBGgDvPI_UfYUMJe51fldiYSxHDwbf5MimGgU7AoFcWXOD3yThzajK-xBcLu4jJAdbMRl1uCOrO1dXx_cp-cHVk7MLSI10uDLd4GHCq37VUQJzurPHY0Fj5ILePae76ltKeU0r7_IK4II4XLAMhW0LmHPchzaeVRXIwllh-ClLPH2hzkW-P9_zvk"
  },
  {
    id: 3,
    name: "Manoj T.",
    role: "Foreman, Croatia",
    quote: "From Pokhara to Zagreb, the support was constant. Highly recommend them for work permit services in Nepal.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC09s0-G0NFmlsM-VFUfXaB2MQHZx1WtpH3bvqAcYzju-h9v3btg683bufpeVfCQD5VZiOB4NREypVvjUj60vAEdxK0BhtM7s6F8cIM49AX8qvCyEQ9KEW7ZHaQKn29abwkIfgLWIaQ5ljMw5rkV0_ikR84_0Bk_ZWSABynZMBtxPJx0qtuG_xNAbA8Ojut8UZWaHWtHDZP8qhdupl8zHRnNs0odAt6vBwS_TxvtzeK3H7O4xnwjdt5Icz3_NgLtlAODLdBZwyTS6Y"
  }
];

export default function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    destination: "Select Destination",
    message: ""
  });

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-[#191c1d] font-body selection:bg-secondary-container selection:text-on-secondary-container">
      {/* Navbar */}
      <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm transition-colors duration-300">
        <div className="flex justify-between items-center max-w-7xl mx-auto px-6 py-4">
          <div className="text-2xl font-black tracking-tighter text-slate-900 font-headline">Workplus Nepal</div>
          <div className="hidden md:flex items-center gap-8 text-sm tracking-tight font-medium">
            <a className="text-amber-600 font-bold border-b-2 border-amber-600 pb-1" href="#">Home</a>
            <a className="text-slate-600 hover:text-slate-900 transition-colors" href="#services">Services</a>
            <a className="text-slate-600 hover:text-slate-900 transition-colors" href="#destinations">Destinations</a>
            <a className="text-slate-600 hover:text-slate-900 transition-colors" href="#jobs">Jobs</a>
            <a className="text-slate-600 hover:text-slate-900 transition-colors" href="#contact">Contact</a>
          </div>
          <button className="gold-dust text-white px-6 py-2.5 rounded-lg font-bold text-sm hover:scale-95 transition-all duration-200">
            Apply Now
          </button>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative min-h-[80vh] flex items-center overflow-hidden bg-white">
          <div className="absolute inset-0 z-0">
            <img 
              className="w-full h-full object-cover opacity-15 grayscale" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDupNnolUsZLm1uqBI6Mhtp6bWPnl7ihsqVz22vZ-nEmhafuV2n8NEGyJoZ6fnpP_D785-TmsjVLxQoVvFyfAmUf8QmaJutJCen8-Nplxr0CdfjN0IkX-ks4JdeJIWPVnxFXQPl03K-inR5SsuY-PLK8hwoE-DR9UVE1oYsWQFyO08BdC6vjmqJCYoBmtUbc0sSvAS2Lawr5b8hkoZtc67pcPe0xkWTZea3gnD5zcgjT5N4GgcZtXFxgrzbt6F5cenovPSwOl9EmTQ" 
              alt="City Background"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <span className="text-xs uppercase tracking-widest font-bold text-secondary mb-4 block">Abroad Job Consultant Nepal</span>
              <h1 className="text-5xl md:text-7xl font-extrabold font-headline leading-[1.1] text-[#00030a] mb-6 tracking-tight">
                Your Global Career <br/><span className="text-secondary">Consultancy.</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
                Expert career advisory bridging Pokhara's talent to premier opportunities in Europe, the Middle East, and beyond. Professional consultancy, verified.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="gold-dust text-white px-8 py-4 rounded-lg font-bold shadow-lg hover:shadow-secondary/20 transition-all">
                  Explore Destinations
                </button>
                <button className="bg-white border-b-2 border-slate-200 px-8 py-4 rounded-lg font-bold text-[#00030a] hover:border-secondary transition-all">
                  Mock Interview Booking
                </button>
              </div>
              <div className="mt-16 flex items-center gap-8">
                <div className="flex flex-col">
                  <span className="text-3xl font-black text-[#00030a]">1234+</span>
                  <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400">DOFE Licensed</span>
                </div>
                <div className="h-10 w-[1px] bg-slate-200"></div>
                <div className="flex flex-col">
                  <span className="text-3xl font-black text-[#00030a]">98%</span>
                  <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Visa Success</span>
                </div>
                <div className="h-10 w-[1px] bg-slate-200"></div>
                <div className="flex flex-col">
                  <span className="text-3xl font-black text-[#00030a]">15+</span>
                  <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Global Partners</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] bg-slate-200 rounded-xl overflow-hidden shadow-2xl">
                <img 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4p8hmfVVf48AFP8mWASMRO1mMgqRJz9Dv5NFj1tqd9S3CDDkuz-KDC6BZZIHATN7SfhUR-i_cCaM356y_RiKSEaJVGZF5QmPffV-6HZ49VCRu5vpQBRRHMOhJxb9v24xxTSU7zouAraWOr7VLKkRIEA88-TM2_FvzVRV2F3TlmogMGdVxG7EMdsLvlKMfJLJwHyQ9sQJLBOBVjy72fA5DbvxdFT0mTF2QZasuHnMtH7nrWQDZLuwRmhzYLhZ4wCmcL1C7fvzb0dM" 
                  alt="Handshake"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-lg shadow-xl hidden md:block max-w-xs">
                <p className="font-headline font-bold text-[#00030a] mb-2 italic">"Local trust, international standards."</p>
                <span className="text-sm text-slate-500">The premier Abroad Job Consultant Nepal, providing expert career advisory from the heart of Pokhara.</span>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-xs uppercase tracking-widest font-bold text-secondary mb-4 block">Our Identity</span>
              <h2 className="text-4xl md:text-5xl font-extrabold font-headline text-[#00030a] mb-8 leading-tight">Pokhara's Premier Abroad Job Consultant.</h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                At Workplus Nepal, we are not a manpower agency; we are your strategic career partners. Based in Pokhara, our consultancy expertise is coupled with a global network that ensures placement transparency and professional growth for our community.
              </p>
              <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                As a leading <strong className="text-[#00030a] font-semibold">Abroad Job Consultant Nepal</strong>, we maintain rigorous standards in career counseling, documentation assistance, and ethical advisory practices.
              </p>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-secondary/10 p-2 rounded-lg">
                    <ShieldCheck className="text-secondary w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#00030a]">DOFE Licensed & Compliant</h4>
                    <p className="text-sm text-slate-500">Fully sanctioned by the Department of Foreign Employment, Nepal.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-secondary/10 p-2 rounded-lg">
                    <Users className="text-secondary w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#00030a]">Personalized Career Architecture</h4>
                    <p className="text-sm text-slate-500">Bespoke roadmaps for long-term international growth.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <span className="text-xs uppercase tracking-widest font-bold text-secondary mb-4 block">The Process</span>
              <h2 className="text-4xl md:text-5xl font-extrabold font-headline text-[#00030a]">Precision Services</h2>
            </div>
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { title: "CV Optimization", icon: FileText, desc: "ATS-friendly resumes tailored for European and Gulf market standards." },
                { title: "Mock Interviews", icon: MessageSquare, desc: "Simulation sessions with industry experts to guarantee candidate confidence." },
                { title: "Visa Processing", icon: CheckCircle2, desc: "End-to-end documentation handling for work permits and embassy clearance." },
                { title: "Pre-onboarding", icon: Plane, desc: "Cultural orientation and logistical support for a seamless transition." }
              ].map((service, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -5 }}
                  className="p-8 bg-slate-50 rounded-xl hover:shadow-xl transition-all border-b-2 border-transparent hover:border-secondary group"
                >
                  <service.icon className="w-10 h-10 text-secondary mb-6 group-hover:scale-110 transition-transform" />
                  <h3 className="text-xl font-bold text-[#00030a] mb-4">{service.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{service.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Destinations Section */}
        <section id="destinations" className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex justify-between items-end mb-16">
              <div>
                <span className="text-xs uppercase tracking-widest font-bold text-secondary mb-4 block">Global Horizons</span>
                <h2 className="text-4xl md:text-5xl font-extrabold font-headline text-[#00030a]">Strategic Destinations</h2>
              </div>
              <p className="text-slate-500 max-w-sm hidden lg:block">Premium Abroad Job Consultant Nepal services for ambitious professionals.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {destinations.map((dest) => (
                <motion.div 
                  key={dest.id}
                  whileHover={{ scale: 1.02 }}
                  className={`${dest.span} relative group overflow-hidden rounded-xl bg-[#00030a] h-[350px] md:h-[400px]`}
                >
                  <img 
                    className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" 
                    src={dest.image} 
                    alt={dest.name}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#00030a] via-transparent to-transparent"></div>
                  <div className="absolute bottom-0 left-0 p-8">
                    <span className="bg-secondary text-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest mb-4 inline-block">
                      {dest.category}
                    </span>
                    <h3 className="text-3xl font-bold text-white mb-2">{dest.name}</h3>
                    <p className="text-white/80 text-sm max-w-md">{dest.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Jobs Board */}
        <section id="jobs" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex justify-between items-center mb-16">
              <h2 className="text-3xl md:text-4xl font-extrabold font-headline text-[#00030a]">Global Career Placement Board</h2>
              <a className="text-secondary font-bold border-b-2 border-secondary pb-1 flex items-center gap-2" href="#">
                View All Vacancies <ArrowRight className="w-4 h-4" />
              </a>
            </div>
            <div className="grid gap-6">
              {jobs.map((job) => (
                <motion.div 
                  key={job.id}
                  whileHover={{ x: 10 }}
                  className="group bg-slate-50 p-6 rounded-lg flex flex-col md:flex-row md:items-center justify-between hover:bg-white hover:shadow-xl transition-all border border-slate-100"
                >
                  <div className="flex gap-6 items-center">
                    <div className="w-16 h-16 bg-slate-200 rounded-lg overflow-hidden flex-shrink-0">
                      <img className="w-full h-full object-cover" src={job.image} alt={job.title} referrerPolicy="no-referrer" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#00030a] group-hover:text-secondary transition-colors">{job.title}</h3>
                      <div className="flex flex-wrap gap-4 mt-1 text-sm text-slate-500 font-medium">
                        <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {job.location}</span>
                        <span className="flex items-center gap-1"><Globe className="w-4 h-4" /> {job.salary}</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 md:mt-0 flex items-center gap-4">
                    <span className="px-4 py-2 bg-slate-200 rounded-full text-[10px] font-bold uppercase tracking-wider text-slate-600">
                      {job.openings}
                    </span>
                    <button className="gold-dust text-white px-6 py-2 rounded font-bold text-sm">
                      Apply Now
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 bg-[#00030a] text-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <span className="text-xs uppercase tracking-widest font-bold text-secondary-container mb-4 block">Social Proof 2.0</span>
              <h2 className="text-4xl md:text-5xl font-extrabold font-headline mb-4">Voices of Success</h2>
              <p className="text-slate-400 max-w-2xl mx-auto">Real stories from real Nepalese workers achieving their dreams through Workplus Nepal.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-12">
              {testimonials.map((t) => (
                <div key={t.id} className="space-y-6">
                  <div className="aspect-video bg-slate-800 rounded-xl relative overflow-hidden group cursor-pointer shadow-2xl">
                    <img className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform" src={t.image} alt={t.name} referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <PlayCircle className="w-16 h-16 text-white opacity-80 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-1">{t.name} | {t.role}</h4>
                    <p className="text-sm text-slate-400 leading-relaxed">"{t.quote}"</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-16">
              <div>
                <span className="text-xs uppercase tracking-widest font-bold text-secondary mb-4 block">Get In Touch</span>
                <h2 className="text-4xl md:text-5xl font-extrabold font-headline text-[#00030a] mb-8">Consult With Experts</h2>
                <div className="space-y-8 mb-12">
                  <div className="flex items-center gap-6 group">
                    <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-all">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#00030a]">Pokhara Headquarters</h4>
                      <p className="text-slate-500">Chipledhunga, Pokhara, Nepal</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 group">
                    <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-all">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#00030a]">Direct Email</h4>
                      <p className="text-slate-500">info@workplusnepal.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 group">
                    <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-all">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#00030a]">Office Line</h4>
                      <p className="text-slate-500">+977 61 5xxxxx</p>
                    </div>
                  </div>
                </div>
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-2 gap-4">
                    <input 
                      className="w-full bg-transparent border-0 border-b-2 border-slate-200 focus:ring-0 focus:border-secondary transition-all py-3 px-0" 
                      placeholder="Full Name" 
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                    <input 
                      className="w-full bg-transparent border-0 border-b-2 border-slate-200 focus:ring-0 focus:border-secondary transition-all py-3 px-0" 
                      placeholder="Email Address" 
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                  <select 
                    className="w-full bg-transparent border-0 border-b-2 border-slate-200 focus:ring-0 focus:border-secondary transition-all py-3 px-0 text-slate-500"
                    value={formData.destination}
                    onChange={(e) => setFormData({...formData, destination: e.target.value})}
                  >
                    <option>Select Destination</option>
                    <option>Poland</option>
                    <option>Croatia</option>
                    <option>UAE</option>
                    <option>Japan</option>
                  </select>
                  <textarea 
                    className="w-full bg-transparent border-0 border-b-2 border-slate-200 focus:ring-0 focus:border-secondary transition-all py-3 px-0" 
                    placeholder="How can we help you?" 
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                  <button className="gold-dust text-white px-10 py-4 rounded-lg font-bold w-full shadow-lg hover:scale-[1.02] transition-transform">
                    Submit Inquiry
                  </button>
                </form>
              </div>
              <div className="h-full min-h-[400px] rounded-2xl overflow-hidden shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 relative">
                <img 
                  className="absolute inset-0 w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC44Zc1fe_vcVwDvgbODcdES4vare5Xkqn_OMG0Xwh96bld7tyL-KVvPUiVN2E4L9FtzdPxoUeaGFR72dcXbEaB4IyafyCk1UGsg6KZF_HhFrLn9gAWq87LVYNMF6C0XxhhZn5NKdgH_fviTyRlrBhf3bAHZ0DPfTZhgm0_xO_hWYX6TkV27Wk73z6jrwqFpdts3Wb6P69XJ_yB3MRIgeLXiXgUhO7VH9D8womfrcucFYtOLdhUIfdG4pd6HC8w0Rfo4vb_iSt0c6Q" 
                  alt="Map"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center p-4">
                  <div className="bg-white p-4 rounded-lg shadow-xl flex items-center gap-3">
                    <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center text-white">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-[#00030a]">Workplus Nepal, Chipledhunga</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-100 py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <h3 className="text-xl font-bold text-[#00030a] mb-6">Workplus Nepal</h3>
            <p className="text-slate-500 mb-6">Empowering Nepalese workforce with expert Abroad Job Consultant services and global career advisory since 2012.</p>
            <div className="flex gap-4">
              <Globe className="text-secondary w-5 h-5 cursor-pointer hover:scale-110 transition-transform" />
              <Users className="text-secondary w-5 h-5 cursor-pointer hover:scale-110 transition-transform" />
              <Headphones className="text-secondary w-5 h-5 cursor-pointer hover:scale-110 transition-transform" />
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-[#00030a]">Quick Links</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><a className="hover:text-secondary transition-colors" href="#">About Us</a></li>
              <li><a className="hover:text-secondary transition-colors" href="#">Privacy Policy</a></li>
              <li><a className="hover:text-secondary transition-colors" href="#">Terms of Service</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-[#00030a]">Explore Jobs</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><a className="hover:text-secondary transition-colors" href="#">Europe Jobs</a></li>
              <li><a className="hover:text-secondary transition-colors" href="#">Middle East Jobs</a></li>
              <li><a className="hover:text-secondary transition-colors" href="#">Japan SSW</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-[#00030a]">Official Seal</h4>
            <div className="p-4 border border-slate-200 rounded-lg bg-white/50">
              <span className="text-[10px] font-black uppercase tracking-widest block text-slate-400 mb-2">Government Authorized</span>
              <p className="text-xs text-[#00030a] font-bold leading-tight">DOFE License No: 1234/080/081.</p>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center text-[10px] text-slate-400 uppercase tracking-widest font-bold">
          <p>© 2024 Workplus Nepal. DOFE License No: 1234/080/081.</p>
          <p>Designed for excellence in Pokhara.</p>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/97798xxxxxxx" 
        target="_blank" 
        className="fixed bottom-8 right-8 z-[100] w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-2xl hover:scale-110 transition-transform cursor-pointer"
      >
        <svg fill="currentColor" height="32" viewBox="0 0 16 16" width="32" xmlns="http://www.w3.org/2000/svg">
          <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.96L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"></path>
        </svg>
      </a>
    </div>
  );
}
