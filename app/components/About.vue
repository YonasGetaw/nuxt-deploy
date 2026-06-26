<template>
  <section id="about" class="py-24 relative bg-slate-50 dark:bg-slate-900 border-b border-slate-200/60 dark:border-slate-800/60 overflow-hidden">
    <!-- Minimal ambient glow -->
    <div class="absolute inset-0 pointer-events-none">
      <div class="absolute top-0 left-1/4 w-[500px] h-[500px] bg-yellow-500/[0.04] dark:bg-teal-500/[0.015] rounded-full blur-3xl"></div>
      <div class="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-amber-500/[0.04] dark:bg-teal-500/[0.015] rounded-full blur-3xl"></div>
    </div>

    <div class="relative z-10 container mx-auto px-6 max-w-6xl">
      
      <!-- ═══════════════════════════════════════════ -->
      <!-- SECTION 1: HEADER                          -->
      <!-- ═══════════════════════════════════════════ -->
      <div class="text-center mb-20">
        <h2 class="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 dark:text-white leading-[1.05] tracking-tight mb-4">
          ABOUT <span class="text-yellow-500 dark:text-teal-400">Me</span>
        </h2>
        <div class="h-1 w-16 bg-yellow-500 dark:bg-teal-500 mx-auto rounded-full"></div>
      </div>

      <!-- ═══════════════════════════════════════════ -->
      <!-- SECTION 2: PHOTO + BIO (Balanced 2-Col)    -->
      <!-- ═══════════════════════════════════════════ -->
      <div class="grid lg:grid-cols-2 gap-16 items-center mb-24">
        
        <!-- Photo Side -->
        <div class="relative max-w-md mx-auto lg:mx-0 w-full">
          <div class="absolute -inset-3 bg-gradient-to-tr from-yellow-400/20 to-blue-500/10 rounded-3xl blur-lg opacity-60 dark:opacity-30"></div>
          <div class="relative bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg">
            <div class="aspect-[4/5] rounded-2xl overflow-hidden">
              <img 
                src="/images/yonas.jpg" 
                alt="Yonas Getaw – Full-Stack Developer"
                class="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
              />
            </div>
          </div>
        </div>

        <!-- Bio Side -->
        <div class="space-y-6">
          <div class="flex items-center gap-3 mb-2">
            <span class="relative flex h-3 w-3">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <span class="font-heading text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">Available for hire</span>
          </div>

          <h3 class="font-heading text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
            Full-Stack Software Engineer & Digital Craftsman
          </h3>

          <div class="space-y-4 font-body text-base lg:text-[1.05rem] text-slate-600 dark:text-slate-300 leading-relaxed">
            <p>
              I'm a passionate developer based in <strong class="text-slate-900 dark:text-white">Addis Ababa, Ethiopia</strong>, specializing in building high-performance web applications with modern technologies like <strong class="text-slate-900 dark:text-white">Go, Node.js, React, and Nuxt 3</strong>.
            </p>
            <p>
              With <strong class="text-slate-900 dark:text-white">5+ years</strong> of hands-on experience, I transform complex ideas into clean, scalable, and user-centric digital products — from secure REST APIs to pixel-perfect frontends.
            </p>
            <p>
              I believe great software tells a story. My mission is to craft experiences that are not only technically excellent but also a joy to use.
            </p>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-wrap gap-4 pt-4">
            <button 
              @click="scrollToContact"
              class="px-7 py-3.5 bg-gradient-to-r from-yellow-500 to-amber-600 dark:from-teal-500 dark:to-teal-600 text-white font-heading font-bold text-sm tracking-wider uppercase rounded-xl shadow-lg shadow-yellow-500/15 dark:shadow-teal-500/20 hover:shadow-xl hover:shadow-yellow-500/25 hover:scale-[1.03] active:scale-95 transition-all duration-300 cursor-pointer border-none"
            >
              Let's Work Together
            </button>
            <a 
              href="#resume"
              class="px-7 py-3.5 border-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-heading font-bold text-sm tracking-wider uppercase rounded-xl hover:border-yellow-500 dark:hover:border-teal-500/50 hover:text-yellow-600 dark:hover:text-teal-400 hover:scale-[1.03] active:scale-95 transition-all duration-300 no-underline inline-block"
            >
              View Resume
            </a>
          </div>
        </div>
      </div>

      <!-- ═══════════════════════════════════════════ -->
      <!-- SECTION 3: STATS ROW                       -->
      <!-- ═══════════════════════════════════════════ -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24">
        <div 
          v-for="stat in quickStats" 
          :key="stat.label"
          class="text-center p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 hover:border-yellow-500/40 dark:hover:border-teal-500/40 hover:-translate-y-1 transition-all duration-300 shadow-sm dark:shadow-none"
        >
          <div class="font-heading text-4xl font-extrabold text-yellow-600 dark:text-teal-400 mb-2">{{ stat.value }}</div>
          <div class="font-body text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">{{ stat.label }}</div>
        </div>
      </div>
      <!-- ═══════════════════════════════════════════ -->
      <!-- SECTION 5: TECH STACK (Scrolling Marquee)   -->
      <!-- ═══════════════════════════════════════════ -->
      <div>
        <h3 class="font-heading text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white text-center mb-3 tracking-tight">
          TECH <span class="text-yellow-500 dark:text-teal-400">Stack</span>
        </h3>
        <p class="font-body text-sm text-slate-500 dark:text-slate-400 text-center mb-10">Technologies I use to bring ideas to life</p>
        
        <div class="relative overflow-hidden py-4">
          <div class="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-slate-50 dark:from-slate-900 to-transparent z-10"></div>
          <div class="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-slate-50 dark:from-slate-900 to-transparent z-10"></div>
          <div class="flex space-x-6 animate-scroll">
            <div 
              v-for="tech in techStack" 
              :key="tech.name"
              class="flex items-center gap-3 px-5 py-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200/60 dark:border-slate-800/80 flex-shrink-0 hover:scale-105 transition-transform duration-300"
            >
              <img :src="tech.logo" :alt="tech.name" class="w-7 h-7 object-contain" />
              <span class="font-heading font-bold text-xs uppercase tracking-wider text-slate-700 dark:text-slate-300">{{ tech.name }}</span>
            </div>
            <!-- Duplicate for infinite loop -->
            <div 
              v-for="tech in techStack" 
              :key="`${tech.name}-dup`"
              class="flex items-center gap-3 px-5 py-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200/60 dark:border-slate-800/80 flex-shrink-0 hover:scale-105 transition-transform duration-300"
            >
              <img :src="tech.logo" :alt="tech.name" class="w-7 h-7 object-contain" />
              <span class="font-heading font-bold text-xs uppercase tracking-wider text-slate-700 dark:text-slate-300">{{ tech.name }}</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const quickStats = [
  { value: '6+', label: 'Projects' },
  { value: '5+', label: 'Years Exp' },
  { value: '3+', label: 'Clients' },
  { value: '99%', label: 'Dedication' }
]

const services = [
  {
    icon: '🖥️',
    title: 'Frontend Development',
    description: 'Building responsive, accessible, and performant user interfaces with Vue.js, Nuxt 3, React, and Tailwind CSS.'
  },
  {
    icon: '⚙️',
    title: 'Backend Engineering',
    description: 'Designing secure, scalable RESTful APIs and microservices with Go, Node.js, Express, and PostgreSQL.'
  },
  {
    icon: '🗄️',
    title: 'Database Design',
    description: 'Architecting efficient data models and queries with PostgreSQL, MongoDB, and Prisma ORM.'
  },
  {
    icon: '🎨',
    title: 'UI/UX Design',
    description: 'Crafting intuitive, beautiful interfaces with a focus on user experience, accessibility, and modern design principles.'
  },
  {
    icon: '🚀',
    title: 'DevOps & Deployment',
    description: 'Setting up CI/CD pipelines, Docker containers, and cloud deployments on AWS, Vercel, and Netlify.'
  },
  {
    icon: '📱',
    title: 'Full-Stack Solutions',
    description: 'End-to-end development from concept to production — architecture, coding, testing, and deployment.'
  }
]

const techStack = [
  { name: 'Vue.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg' },
  { name: 'Nuxt 3', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nuxtjs/nuxtjs-original.svg' },
  { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'TypeScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
  { name: 'Tailwind', logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg' },
  { name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
  { name: 'Go', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original-wordmark.svg' },
  { name: 'MongoDB', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
  { name: 'PostgreSQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
  { name: 'Docker', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
  { name: 'Git', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
  { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' }
]

const scrollToContact = () => {
  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<style scoped>
@keyframes scroll {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
.animate-scroll {
  animation: scroll 28s linear infinite;
}
</style>