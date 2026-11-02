// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import { useAuth } from "../hooks/useAuth";
// import API from "../services/api";

// import {
//   Sparkles,
//   FileText,
//   Gift,
//   ChevronRight,
//   ArrowUpRight,
//   GraduationCap,
//   BookOpen,
//   MessageSquare,
//   Star
// } from "lucide-react";

// const Dashboard = () => {
//   const { user } = useAuth();

//   const [stats, setStats] = useState({
//     pyqCount: 0,
//     scholarshipsCount: 0,
//     aiPredictor: "Live",
//   });

//   const [loading, setLoading] = useState(true);

//   // =========================================================
//   // FETCH DASHBOARD DATA
//   // =========================================================

//   useEffect(() => {
//     const fetchDashboardData = async () => {
//       try {
//         setLoading(true);

//         const pyqRes = await API.get(
//           `/pyqs?branch=${user?.branch || ""}&semester=${
//             user?.semester || ""
//           }`
//         );

//         const schRes = await API.get("/scholarships");

//         setStats({
//           pyqCount: pyqRes.data.count || 0,
//           scholarshipsCount: schRes.data.count || 0,
//           aiPredictor: "Live",
//         });
//       } catch (error) {
//         console.error(
//           "Failed to load dashboard metrics:",
//           error
//         );

//         setStats({
//           pyqCount: 0,
//           scholarshipsCount: 0,
//           aiPredictor: "Live",
//         });
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (user) {
//       fetchDashboardData();
//     }
//   }, [user]);

//   // =========================================================
//   // STAT CARDS
//   // =========================================================

//   const statCards = [
//     {
//       name: "PYQ PAPERS",
//       count: stats.pyqCount,
//       subtitle: "For your semester",
//       icon: FileText,
//       color:
//         "text-sky-400 bg-sky-500/10 border-sky-500/20",
//       link: "/pyqs",
//     },

//     {
//       name: "SCHOLARSHIPS",
//       count: stats.scholarshipsCount,
//       subtitle: "Available now",
//       icon: Gift,
//       color:
//         "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
//       link: "/scholarships",
//     },

//     {
//       name: "AI PREDICTOR",
//       count: stats.aiPredictor,
//       subtitle: "Smart predictions",
//       icon: Sparkles,
//       color:
//         "text-violet-400 bg-violet-500/10 border-violet-500/20",
//       link: "/predictor",
//     },
//   ];

//   return (
//     <div className="w-full">

//       {/* =====================================================
//           WELCOME HERO
//       ====================================================== */}

//       <section
//         className="
//           relative
//           overflow-hidden
//           rounded-3xl
//           border
//           border-slate-800/80
//           bg-gradient-to-br
//           from-sky-950/70
//           via-slate-950
//           to-purple-950/40
//           p-7
//           md:p-8
//         "
//       >

//         {/* Background Glow */}

//         <div
//           className="
//             absolute
//             -top-32
//             -right-20
//             w-80
//             h-80
//             rounded-full
//             bg-purple-500/10
//             blur-3xl
//             pointer-events-none
//           "
//         />

//         <div
//           className="
//             absolute
//             -bottom-32
//             -left-20
//             w-72
//             h-72
//             rounded-full
//             bg-sky-500/10
//             blur-3xl
//             pointer-events-none
//           "
//         />

//         <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8">

//           {/* LEFT SIDE */}

//           <div className="flex-1">

//             {/* Welcome Badge */}

//             <div
//               className="
//                 inline-flex
//                 items-center
//                 gap-2
//                 px-3
//                 py-1.5
//                 rounded-full
//                 bg-sky-500/10
//                 border
//                 border-sky-500/20
//                 text-sky-400
//                 text-xs
//                 font-semibold
//                 mb-5
//               "
//             >
//               <Sparkles className="w-3.5 h-3.5" />

//               Welcome Back, AKTU Exam Ready
//             </div>

//             {/* Heading */}

//             <h1
//               className="
//                 text-3xl
//                 md:text-4xl
//                 lg:text-[38px]
//                 font-extrabold
//                 text-white
//                 tracking-tight
//               "
//             >
//               Hi, {user?.name}!
//             </h1>

//             {/* Description */}

//             <p
//               className="
//                 mt-4
//                 text-sm
//                 md:text-base
//                 text-slate-400
//                 max-w-2xl
//                 leading-7
//               "
//             >
//               Your academic portal for{" "}

//               <span className="text-purple-400 font-semibold">
//                 {user?.branch}
//               </span>{" "}

//               (Semester {user?.semester}) is ready.

//               Explore previous year papers, analyze exam trends
//               with AI, and discover scholarship opportunities
//               for your academic journey.
//             </p>

//             {/* Buttons */}

//             <div className="flex flex-wrap gap-3 mt-7">

//               {/* AI BUTTON */}

//               <Link
//                 to="/predictor"
//                 className="
//                   inline-flex
//                   items-center
//                   gap-2
//                   px-5
//                   py-3
//                   rounded-xl
//                   bg-gradient-to-r
//                   from-blue-500
//                   to-purple-600
//                   text-white
//                   text-sm
//                   font-semibold
//                   hover:from-blue-600
//                   hover:to-purple-700
//                   transition-all
//                   shadow-lg
//                   shadow-purple-500/10
//                 "
//               >
//                 <Sparkles className="w-4 h-4" />

//                 Try AI Predictor

//                 <ArrowUpRight className="w-4 h-4" />
//               </Link>

//               {/* PYQ BUTTON */}

//               <Link
//                 to="/pyqs"
//                 className="
//                   inline-flex
//                   items-center
//                   gap-2
//                   px-5
//                   py-3
//                   rounded-xl
//                   bg-slate-900/70
//                   border
//                   border-slate-700
//                   text-slate-300
//                   text-sm
//                   font-semibold
//                   hover:border-sky-500/30
//                   hover:text-sky-400
//                   transition-all
//                 "
//               >
//                 <FileText className="w-4 h-4" />

//                 Browse PYQs
//               </Link>

//             </div>

//           </div>


//           {/* =================================================
//               RIGHT SIDE — ACADEMIC ILLUSTRATION
//           ================================================= */}

//           {/* ================= GRADUATION IMAGE ================= */}

// <div
//   className="
//     hidden
//     lg:flex
//     w-72
//     h-64
//     relative
//     items-center
//     justify-center
//     flex-shrink-0
//   "
// >
//   {/* Decorative Stars */}

//   <div className="absolute top-4 right-8 text-purple-400 text-lg">
//     ✦
//   </div>

//   <div className="absolute top-16 left-5 text-purple-500/50 text-sm">
//     ✦
//   </div>

//   <div className="absolute bottom-10 right-2 text-purple-400/60 text-sm">
//     ✦
//   </div>

//   {/* Graduation Cap + Books Image */}

//   <img
//   src="/graduationcap.png"
//   alt="Graduation cap and books"
//   className="w-72 h-auto object-contain"
// />

// </div>
        

//         </div>

//       </section>


//       {/* =====================================================
//           STAT CARDS
//       ====================================================== */}

//       <section className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">

//         {statCards.map((stat) => {

//           const IconComponent = stat.icon;

//           return (
//             <Link
//               key={stat.name}
//               to={stat.link}
//               className="
//                 group
//                 relative
//                 overflow-hidden
//                 rounded-2xl
//                 border
//                 border-slate-800
//                 bg-slate-950/60
//                 p-6
//                 hover:-translate-y-1
//                 hover:border-slate-700
//                 transition-all
//                 duration-300
//               "
//             >

//               <div className="flex items-start gap-5">

//                 {/* ICON */}

//                 <div
//                   className={`
//                     w-14
//                     h-14
//                     shrink-0
//                     rounded-xl
//                     border
//                     flex
//                     items-center
//                     justify-center
//                     ${stat.color}
//                     group-hover:scale-105
//                     transition-transform
//                     duration-300
//                   `}
//                 >
//                   <IconComponent className="w-7 h-7" />
//                 </div>

//                 {/* TEXT */}

//                 <div>

//                   <span
//                     className="
//                       text-xs
//                       text-slate-500
//                       font-semibold
//                       tracking-wide
//                     "
//                   >
//                     {stat.name}
//                   </span>

//                   <p
//                     className="
//                       text-3xl
//                       font-extrabold
//                       text-slate-100
//                       mt-1
//                     "
//                   >
//                     {loading ? (
//                       <span className="inline-block w-14 h-8 skeleton rounded" />
//                     ) : (
//                       stat.count
//                     )}
//                   </p>

//                   <p className="text-sm text-slate-500 mt-1">
//                     {stat.subtitle}
//                   </p>

//                 </div>

//               </div>

//             </Link>
//           );
//         })}

//       </section>


//       {/* =====================================================
//           SMART STUDY FEATURES
//       ====================================================== */}

//       <section
//         className="
//           mt-6
//           rounded-3xl
//           border
//           border-slate-800
//           bg-slate-950/50
//           p-6
//           md:p-7
//         "
//       >

//         {/* SECTION HEADER */}

//         <div className="flex items-center justify-between mb-5">

//           <h2
//             className="
//               text-lg
//               font-bold
//               text-slate-200
//               flex
//               items-center
//               gap-2
//             "
//           >
//             <Sparkles className="w-5 h-5 text-blue-400" />

//             Smart Study Features
//           </h2>

//           <span
//             className="
//               text-[10px]
//               uppercase
//               tracking-wider
//               font-semibold
//               text-purple-400
//             "
//           >
//             Powered by AI
//           </span>

//         </div>


//         {/* FEATURE CARDS */}

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

//           {/* =================================================
//               AI PREDICTOR CARD
//           ================================================== */}

//           <Link
//             to="/predictor"
//             className="
//               relative
//               overflow-hidden
//               p-6
//               rounded-2xl
//               border
//               border-purple-500/20
//               bg-gradient-to-br
//               from-purple-950/60
//               via-purple-950/30
//               to-slate-950/70
//               hover:border-purple-400/40
//               transition-all
//               duration-300
//               group
//             "
//           >

//             {/* Glow */}

//             <div
//               className="
//                 absolute
//                 -top-16
//                 -right-16
//                 w-36
//                 h-36
//                 bg-purple-500/10
//                 rounded-full
//                 blur-3xl
//               "
//             />

//             <div className="relative">

//               {/* TOP */}

//               <div className="flex items-center justify-between">

//                 <div
//                   className="
//                     w-12
//                     h-12
//                     rounded-xl
//                     bg-purple-500/10
//                     border
//                     border-purple-500/20
//                     flex
//                     items-center
//                     justify-center
//                   "
//                 >
//                   <Sparkles className="w-6 h-6 text-purple-400" />
//                 </div>

//                 <span
//                   className="
//                     px-3
//                     py-1
//                     rounded-full
//                     bg-purple-500/10
//                     text-purple-300
//                     text-[10px]
//                     font-bold
//                     uppercase
//                   "
//                 >
//                   Live
//                 </span>

//               </div>

//               {/* TITLE */}

//               <h3
//                 className="
//                   mt-6
//                   text-xl
//                   font-bold
//                   text-slate-100
//                   group-hover:text-purple-400
//                   transition-colors
//                 "
//               >
//                 AI Question Predictor
//               </h3>

//               {/* DESCRIPTION */}

//               <p
//                 className="
//                   text-sm
//                   text-slate-400
//                   mt-2
//                   leading-6
//                   max-w-md
//                 "
//               >
//                 Discover high-probability exam questions by
//                 analyzing previous year papers with AI.
//               </p>

//               {/* ACTION */}

//               <div
//                 className="
//                   mt-6
//                   flex
//                   items-center
//                   text-sm
//                   font-semibold
//                   text-purple-400
//                 "
//               >
//                 Get Predictions

//                 <ArrowUpRight
//                   className="
//                     w-4
//                     h-4
//                     ml-2
//                     group-hover:translate-x-1
//                     group-hover:-translate-y-1
//                     transition-transform
//                   "
//                 />
//               </div>

//             </div>

//           </Link>


//           {/* =================================================
//               PYQ REPOSITORY CARD
//           ================================================== */}

//           <Link
//             to="/pyqs"
//             className="
//               relative
//               overflow-hidden
//               p-6
//               rounded-2xl
//               border
//               border-sky-500/20
//               bg-gradient-to-br
//               from-sky-950/50
//               via-slate-950/50
//               to-slate-950
//               hover:border-sky-400/40
//               transition-all
//               duration-300
//               group
//             "
//           >

//             {/* Glow */}

//             <div
//               className="
//                 absolute
//                 -top-16
//                 -right-16
//                 w-36
//                 h-36
//                 bg-sky-500/10
//                 rounded-full
//                 blur-3xl
//               "
//             />

//             <div className="relative">

//               {/* TOP */}

//               <div className="flex items-center justify-between">

//                 <div
//                   className="
//                     w-12
//                     h-12
//                     rounded-xl
//                     bg-sky-500/10
//                     border
//                     border-sky-500/20
//                     flex
//                     items-center
//                     justify-center
//                   "
//                 >
//                   <FileText className="w-6 h-6 text-sky-400" />
//                 </div>

//                 <span
//                   className="
//                     px-3
//                     py-1
//                     rounded-full
//                     bg-sky-500/10
//                     text-sky-400
//                     text-[10px]
//                     font-bold
//                     uppercase
//                   "
//                 >
//                   Live
//                 </span>

//               </div>

//               {/* TITLE */}

//               <h3
//                 className="
//                   mt-6
//                   text-xl
//                   font-bold
//                   text-slate-100
//                   group-hover:text-sky-400
//                   transition-colors
//                 "
//               >
//                 PYQ Repository
//               </h3>

//               {/* DESCRIPTION */}

//               <p
//                 className="
//                   text-sm
//                   text-slate-400
//                   mt-2
//                   leading-6
//                   max-w-md
//                 "
//               >
//                 Search and download previous year papers
//                 by subject, semester and year.
//               </p>

//               {/* ACTION */}

//               <div
//                 className="
//                   mt-6
//                   flex
//                   items-center
//                   text-sm
//                   font-semibold
//                   text-sky-400
//                 "
//               >
//                 Explore PYQs

//                 <ArrowUpRight
//                   className="
//                     w-4
//                     h-4
//                     ml-2
//                     group-hover:translate-x-1
//                     group-hover:-translate-y-1
//                     transition-transform
//                   "
//                 />
//               </div>

//             </div>

//           </Link>

//         </div>
//         <footer className="text-center py-6 mt-10 border-t border-slate-800">
//   <p className="text-sm text-slate-500">
//     Made by Pallavi Tripathi
//   </p>
// </footer>

//       </section>

//     </div>
//   );
// };

// export default Dashboard;
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import API from "../services/api";

import {
  Sparkles,
  FileText,
  Gift,
  ArrowUpRight,
  BookOpen,
  MessageSquare,
  Star,
  Brain,
  ChevronRight,
} from "lucide-react";

const Dashboard = () => {
  const { user } = useAuth();

  const [stats, setStats] = useState({
    pyqCount: 0,
    scholarshipsCount: 0,
    aiPredictor: "Live",
  });
  const [loading, setLoading] = useState(true);

  // Fetch the dashboard counts from the existing backend endpoints.
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);

        const pyqRes = await API.get(
          `/pyqs?branch=${user?.branch || ""}&semester=${user?.semester || ""}`
        );
        const schRes = await API.get("/scholarships");

        setStats({
          pyqCount: pyqRes.data.count || 0,
          scholarshipsCount: schRes.data.count || 0,
          aiPredictor: "Live",
        });
      } catch (error) {
        console.error("Failed to load dashboard metrics:", error);
        setStats({
          pyqCount: 0,
          scholarshipsCount: 0,
          aiPredictor: "Live",
        });
      } finally {
        setLoading(false);
      }
    };

    if (user) fetchDashboardData();
  }, [user]);

  const statCards = [
    {
      name: "PYQ PAPERS",
      count: stats.pyqCount,
      subtitle: "For your semester",
      icon: FileText,
      iconClass: "text-sky-400 bg-sky-500/10 border-sky-500/20",
      cardClass: "hover:border-sky-500/40",
      link: "/pyqs",
    },
    {
      name: "SCHOLARSHIPS",
      count: stats.scholarshipsCount,
      subtitle: "Available now",
      icon: Gift,
      iconClass: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
      cardClass: "hover:border-emerald-500/40",
      link: "/scholarships",
    },
    {
      name: "AI PREDICTOR",
      count: stats.aiPredictor,
      subtitle: "Smart predictions",
      icon: Sparkles,
      iconClass: "text-violet-400 bg-violet-500/10 border-violet-500/20",
      cardClass: "hover:border-violet-500/40",
      link: "/predictor",
    },
  ];

  const resources = [
    {
      title: "Notes Repository",
      description: "Access study notes for your subjects",
      action: "Access Notes",
      link: "/notes",
      icon: BookOpen,
      theme: "emerald",
    },
    {
      title: "Share Your Feedback",
      description: "Help us improve AKTU Copilot",
      action: "Share Feedback",
      link: "/feedback",
      icon: MessageSquare,
      theme: "amber",
    },
    {
      title: "Student Reviews",
      description: "Read what other students say",
      action: "View Reviews",
      link: "/reviews",
      icon: Star,
      theme: "pink",
    },
  ];

  const resourceTheme = {
    emerald: {
      card: "border-emerald-500/20 from-emerald-950/60 via-slate-950/80 to-slate-950 hover:border-emerald-400/50",
      glow: "bg-emerald-500/10",
      icon: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
      title: "group-hover:text-emerald-400",
      action: "text-emerald-400",
      button: "bg-emerald-500/10 border-emerald-500/20 text-emerald-300",
    },
    amber: {
      card: "border-amber-500/20 from-amber-950/60 via-slate-950/80 to-slate-950 hover:border-amber-400/50",
      glow: "bg-amber-500/10",
      icon: "bg-amber-500/10 border-amber-500/20 text-amber-400",
      title: "group-hover:text-amber-400",
      action: "text-amber-400",
      button: "bg-amber-500/10 border-amber-500/20 text-amber-300",
    },
    pink: {
      card: "border-pink-500/20 from-pink-950/60 via-slate-950/80 to-slate-950 hover:border-pink-400/50",
      glow: "bg-pink-500/10",
      icon: "bg-pink-500/10 border-pink-500/20 text-pink-400",
      title: "group-hover:text-pink-400",
      action: "text-pink-400",
      button: "bg-pink-500/10 border-pink-500/20 text-pink-300",
    },
  };

  return (
    <div className="w-full space-y-6 md:space-y-7">
      {/* WELCOME HERO */}
      <section className="relative isolate overflow-hidden rounded-3xl border border-slate-800/80 bg-gradient-to-br from-sky-950/80 via-slate-950 to-purple-950/50 px-6 py-7 md:px-8 md:py-8">
        <div className="pointer-events-none absolute -right-16 -top-28 h-80 w-80 rounded-full bg-purple-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl" />

        <div className="relative flex min-h-[190px] items-center justify-between gap-8">
          <div className="max-w-3xl flex-1">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-sky-500/25 bg-sky-500/10 px-3 py-1.5 text-xs font-semibold text-sky-400">
              <Sparkles className="h-3.5 w-3.5" />
              Welcome Back, AKTU Exam Ready
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl lg:text-[38px]">
              Hi, {user?.name || "Student"}!
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
              Your academic portal for{" "}
              <span className="font-semibold text-fuchsia-400">
                {user?.branch || "your branch"}
              </span>{" "}
              (Semester {user?.semester || "—"}) is ready. Explore previous year
              papers, analyze exam trends with AI, and discover scholarship
              opportunities for your academic journey.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/predictor"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-500/10 transition-all hover:-translate-y-0.5 hover:from-blue-600 hover:to-purple-700"
              >
                <Sparkles className="h-4 w-4" />
                Try AI Predictor
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="/pyqs"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-5 py-3 text-sm font-semibold text-slate-200 transition-all hover:border-sky-500/40 hover:text-sky-400"
              >
                <FileText className="h-4 w-4" />
                Browse PYQs
              </Link>
            </div>
          </div>

          <div className="relative hidden h-56 w-64 shrink-0 items-center justify-center lg:flex xl:w-72">
            <span className="absolute right-5 top-3 text-xl text-purple-400">✦</span>
            <span className="absolute left-3 top-14 text-sm text-purple-500/60">✦</span>
            <span className="absolute bottom-7 right-1 text-lg text-purple-400/70">✦</span>
            <img
              src="/graduationcap.png"
              alt="Graduation cap and books"
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      </section>

      {/* DASHBOARD STAT CARDS */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.name}
              to={stat.link}
              className={`group flex items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-950/60 p-5 transition-all duration-300 hover:-translate-y-1 ${stat.cardClass}`}
            >
              <div className="flex min-w-0 items-center gap-5">
                <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border ${stat.iconClass}`}>
                  <Icon className="h-7 w-7" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold tracking-wide text-slate-500">
                    {stat.name}
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-slate-100">
                    {loading ? (
                      <span className="inline-block h-8 w-14 animate-pulse rounded bg-slate-800" />
                    ) : (
                      stat.count
                    )}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">{stat.subtitle}</p>
                </div>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-slate-300 transition-all group-hover:border-slate-500 group-hover:text-white">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          );
        })}
      </section>

      {/* SMART STUDY FEATURES */}
      <section>
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="flex items-center gap-3 text-lg font-bold text-slate-100 md:text-xl">
            <span className="h-6 w-1 rounded-full bg-gradient-to-b from-purple-400 to-fuchsia-500" />
            Smart Study Features
          </h2>
          <span className="hidden items-center gap-2 text-xs text-slate-400 sm:flex">
            Explore powerful tools to enhance your preparation
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-slate-300">
              <ChevronRight className="h-4 w-4" />
            </span>
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {/* AI PREDICTOR FEATURE */}
          <Link
            to="/predictor"
            className="group relative flex min-h-[112px] items-center gap-5 overflow-hidden rounded-2xl border border-purple-500/20 bg-gradient-to-br from-purple-950/70 via-slate-950/80 to-slate-950 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/50"
          >
            <div className="pointer-events-none absolute -bottom-20 right-10 h-40 w-64 rounded-full bg-purple-500/10 blur-3xl" />
            <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-purple-500/20 bg-purple-500/10 text-purple-400">
              <Brain className="h-8 w-8" />
            </div>
            <div className="relative min-w-0 flex-1">
              <h3 className="text-base font-bold text-slate-100 transition-colors group-hover:text-purple-400 md:text-lg">
                AI Question Predictor
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Get AI-powered predictions for probable questions
              </p>
            </div>
            <span className="relative inline-flex shrink-0 items-center gap-2 rounded-xl bg-purple-600/80 px-4 py-2.5 text-xs font-semibold text-white transition-colors group-hover:bg-purple-500 sm:text-sm">
              Try Now <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>

          {/* PYQ FEATURE */}
          <Link
            to="/pyqs"
            className="group relative flex min-h-[112px] items-center gap-5 overflow-hidden rounded-2xl border border-sky-500/20 bg-gradient-to-br from-sky-950/70 via-slate-950/80 to-slate-950 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/50"
          >
            <div className="pointer-events-none absolute -bottom-20 right-10 h-40 w-64 rounded-full bg-sky-500/10 blur-3xl" />
            <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-sky-500/20 bg-sky-500/10 text-sky-400">
              <FileText className="h-8 w-8" />
            </div>
            <div className="relative min-w-0 flex-1">
              <h3 className="text-base font-bold text-slate-100 transition-colors group-hover:text-sky-400 md:text-lg">
                PYQ Repository
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Access previous year question papers
              </p>
            </div>
            <span className="relative inline-flex shrink-0 items-center gap-2 rounded-xl bg-sky-600/70 px-4 py-2.5 text-xs font-semibold text-white transition-colors group-hover:bg-sky-500 sm:text-sm">
              Browse <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </section>

      {/* STUDENT RESOURCES & COMMUNITY */}
      <section>
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="flex items-center gap-3 text-lg font-bold text-slate-100 md:text-xl">
            <span className="h-6 w-1 rounded-full bg-gradient-to-b from-purple-400 to-fuchsia-500" />
            Student Resources &amp; Community
          </h2>
          <span className="hidden items-center gap-2 text-xs text-slate-400 sm:flex">
            Everything you need to learn, share and grow together.
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-slate-300">
              <ChevronRight className="h-4 w-4" />
            </span>
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {resources.map((resource) => {
            const Icon = resource.icon;
            const theme = resourceTheme[resource.theme];
            return (
              <Link
                key={resource.title}
                to={resource.link}
                className={`group relative flex min-h-[120px] items-center gap-4 overflow-hidden rounded-2xl border bg-gradient-to-br p-5 transition-all duration-300 hover:-translate-y-1 ${theme.card}`}
              >
                <div className={`pointer-events-none absolute -right-12 -top-16 h-36 w-36 rounded-full blur-3xl ${theme.glow}`} />
                <div className={`relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border ${theme.icon}`}>
                  <Icon className="h-8 w-8" />
                </div>
                <div className="relative min-w-0 flex-1">
                  <h3 className={`text-base font-bold text-slate-100 transition-colors ${theme.title}`}>
                    {resource.title}
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-slate-400 sm:text-sm">
                    {resource.description}
                  </p>
                </div>
                <span className={`relative hidden shrink-0 items-center gap-1 rounded-full border px-3 py-2 text-xs font-semibold sm:inline-flex ${theme.button}`}>
                  {resource.action}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-8 border-t border-slate-800 py-5 text-center">
        <p className="text-sm text-slate-500">
          Made by Pallavi Tripathi <span className="text-red-400">♥</span>
        </p>
      </footer>
    </div>
  );
};

export default Dashboard;