<template>
  <section id="resume" class="py-24 relative overflow-hidden bg-white dark:bg-slate-950 border-b border-slate-200/60 dark:border-slate-800/60">
    <!-- Subtle ambient glow background -->
    <div class="absolute inset-0 pointer-events-none">
      <div class="absolute top-1/3 left-10 w-96 h-96 bg-yellow-500/[0.03] dark:bg-teal-500/[0.015] rounded-full blur-3xl"></div>
      <div class="absolute bottom-1/3 right-10 w-96 h-96 bg-amber-500/[0.03] dark:bg-teal-500/[0.015] rounded-full blur-3xl"></div>
    </div>

    <div class="relative z-10 container mx-auto px-6 max-w-6xl">
      <!-- Section Header -->
      <div class="text-center mb-20">
        <h2 class="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 dark:text-white leading-[1.05] tracking-tight mb-4">
          MY <span class="text-yellow-500 dark:text-teal-400">Resume</span>
        </h2>
        <div class="h-1 w-16 bg-yellow-500 dark:bg-teal-500 mx-auto rounded-full"></div>
      </div>

      <!-- Experience & Education Grid -->
      <div class="grid lg:grid-cols-2 gap-16 mb-24">
        
        <!-- Experience Column -->
        <div class="space-y-10">
          <h3 class="font-heading text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-3">
            <span class="w-8 h-8 rounded-lg bg-yellow-500/10 dark:bg-teal-500/20 text-yellow-600 dark:text-teal-400 flex items-center justify-center text-base">💼</span>
            Experience
          </h3>

          <div class="relative pl-6 border-l border-slate-200 dark:border-slate-800 space-y-10">
            <div 
              v-for="(exp, index) in experience" 
              :key="index"
              class="relative group"
            >
              <!-- Timeline node -->
              <div class="absolute -left-[30px] top-1.5 w-4 h-4 rounded-full bg-slate-200 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-950 group-hover:bg-yellow-500 dark:group-hover:bg-teal-500 group-hover:scale-125 transition-all duration-300"></div>
              
              <!-- Content Card -->
              <div class="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 hover:border-yellow-500/40 dark:hover:border-teal-500/30 hover:shadow-lg transition-all duration-300">
                <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span class="text-[10px] font-heading font-black tracking-widest uppercase text-yellow-700 dark:text-teal-400 bg-yellow-500/10 dark:bg-teal-500/20 px-3 py-1 rounded-full">{{ exp.period }}</span>
                  <span class="text-xs font-semibold text-slate-400 dark:text-slate-500 flex items-center gap-1.5 font-body">
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z"/>
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                    </svg>
                    {{ exp.location }}
                  </span>
                </div>
                <h4 class="font-heading text-lg font-extrabold text-slate-900 dark:text-white mb-1 group-hover:text-yellow-600 dark:group-hover:text-teal-400 transition-colors duration-200">{{ exp.role }}</h4>
                <p class="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3 font-body">{{ exp.company }}</p>
                <p class="text-sm text-slate-500 dark:text-slate-450 leading-relaxed font-body">{{ exp.description }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Education Column -->
        <div class="space-y-10">
          <h3 class="font-heading text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-3">
            <span class="w-8 h-8 rounded-lg bg-blue-500/10 dark:bg-blue-500/20 text-blue-600 dark:text-blue-500 flex items-center justify-center text-base">🎓</span>
            Education
          </h3>

          <div class="relative pl-6 border-l border-slate-200 dark:border-slate-800 space-y-10">
            <div 
              v-for="(edu, index) in education" 
              :key="index"
              class="relative group"
            >
              <!-- Timeline node -->
              <div class="absolute -left-[30px] top-1.5 w-4 h-4 rounded-full bg-slate-200 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-950 group-hover:bg-blue-500 group-hover:scale-125 transition-all duration-300"></div>
              
              <!-- Content Card -->
              <div class="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 hover:border-blue-500/40 dark:hover:border-blue-500/30 hover:shadow-lg transition-all duration-300">
                <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span class="text-[10px] font-heading font-black tracking-widest uppercase text-blue-700 dark:text-blue-500 bg-blue-500/10 dark:bg-blue-500/20 px-3 py-1 rounded-full">{{ edu.period }}</span>
                  <span class="text-xs font-semibold text-slate-400 dark:text-slate-500 flex items-center gap-1.5 font-body">
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z"/>
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                    </svg>
                    {{ edu.location }}
                  </span>
                </div>
                <h4 class="font-heading text-lg font-extrabold text-slate-900 dark:text-white mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-500 transition-colors duration-200">{{ edu.degree }}</h4>
                <p class="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3 font-body">{{ edu.school }}</p>
                <p class="text-sm text-slate-500 dark:text-slate-450 leading-relaxed font-body">{{ edu.description }}</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      <!-- Personal Info & Languages Grid -->
      <div class="grid md:grid-cols-2 gap-12 pt-16 border-t border-slate-200/60 dark:border-slate-800/60">
        
        <!-- Personal Details -->
        <div class="space-y-6">
          <h4 class="font-heading text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-3">
            <span class="w-8 h-8 rounded-lg bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-500 flex items-center justify-center text-base">👤</span>
            Personal Details
          </h4>
          <div class="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 shadow-sm">
            <div class="grid grid-cols-2 gap-6">
              <div v-for="info in personalInfo" :key="info.label" class="space-y-1">
                <span class="text-[10px] font-heading font-black tracking-widest text-slate-400 dark:text-slate-500 uppercase">{{ info.label }}</span>
                <p class="text-sm font-bold text-slate-850 dark:text-slate-200 font-heading">{{ info.value }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Languages -->
        <div class="space-y-6">
          <h4 class="font-heading text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-3">
            <span class="w-8 h-8 rounded-lg bg-purple-500/10 dark:bg-purple-500/20 text-purple-600 dark:text-purple-500 flex items-center justify-center text-base">🗣️</span>
            Languages
          </h4>
          <div class="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 shadow-sm space-y-5">
            <div v-for="lang in languages" :key="lang.name" class="space-y-2">
              <div class="flex justify-between items-end">
                <div>
                  <span class="text-sm font-bold text-slate-800 dark:text-white font-heading">{{ lang.name }}</span>
                  <span class="text-xs text-slate-400 dark:text-slate-500 ml-2">({{ lang.level }})</span>
                </div>
                <span class="text-xs font-black text-purple-600 dark:text-purple-400 font-heading">{{ lang.percentage }}%</span>
              </div>
              <div class="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
                <div class="bg-gradient-to-r from-purple-500 to-indigo-500 h-full rounded-full" :style="{ width: lang.percentage + '%' }"></div>
              </div>
            </div>
          </div>
        </div>

      </div>

      <!-- Action Button (Download CV) -->
      <div class="text-center mt-20">
        <a 
          href="/Yonas_Getaw_CV.pdf" 
          download="Yonas_Getaw_CV.pdf"
          class="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-yellow-500 to-amber-600 dark:from-teal-500 dark:to-teal-600 text-slate-950 font-heading font-black tracking-widest uppercase text-xs rounded-xl shadow-lg shadow-yellow-500/10 dark:shadow-teal-500/10 hover:shadow-xl hover:shadow-yellow-500/20 dark:hover:shadow-teal-500/20 hover:scale-[1.03] active:scale-95 transition-all duration-300 border-none cursor-pointer no-underline"
        >
          <svg class="w-4.5 h-4.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
          </svg>
          Download CV
        </a>
      </div>

    </div>
  </section>
</template>

<script setup>
const experience = [
  {
    period: '2025 - Present',
    role: 'Full-Stack Developer',
    company: 'Self-Employed / Freelance',
    location: 'Debre Birhan, Ethiopia',
    description: 'Design and develop full-stack web applications from concept to deployment. Build responsive frontend interfaces and scalable backend systems, including RESTful APIs, authentication, and database management.'
  },
  {
    period: '01/2025 - 04/2025',
    role: 'Full-Stack Developer Intern',
    company: 'Phenix Opia Software Company',
    location: 'Remote / Hybrid',
    description: 'Developed a full-stack Event Management System using the PERN (PostgreSQL, Express, React, Node.js) stack, enabling event planning, registration, ticketing, and administrative dashboards with real-time analytics.'
  }
]

const education = [
  {
    period: '01/2023 - Present',
    degree: 'Bachelor of Science (BSc) in Software Engineering',
    school: 'Debre Birhan University',
    location: 'Debre Birhan, Ethiopia',
    description: 'Software Engineering student with a solid foundation in OOP, data structures, algorithms, databases, and software design. Alongside studies, working on building end-to-end web applications (responsive frontends, RESTful APIs, database systems, authentication, and deployment).'
  }
]

const languages = [
  { name: 'Amharic', level: 'Native Language', percentage: 100 },
  { name: 'English', level: 'Professional & Academic', percentage: 85 }
]

const personalInfo = [
  { label: 'Nationality', value: 'Ethiopian' },
  { label: 'Gender', value: 'Male' },
  { label: 'Birth Date', value: 'April 28, 2005' },
  { label: 'Location', value: 'Addis Abeba, Ethiopia' }
]
</script>
