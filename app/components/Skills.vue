<template>
  <section id="skills" class="relative py-24 overflow-hidden bg-slate-50 dark:bg-slate-900 border-b border-slate-200/60 dark:border-slate-800/60">
    <!-- Animated Background -->
    <div class="absolute inset-0 overflow-hidden">
      <!-- Floating Tech Icons -->
      <div 
        v-for="(icon, index) in floatingIcons" 
        :key="index"
        class="absolute text-2xl opacity-10 dark:opacity-5 animate-float"
        :style="{
          left: `${icon.x}%`,
          top: `${icon.y}%`,
          animationDelay: `${icon.delay}s`,
          animationDuration: `${icon.duration}s`
        }"
      >
        {{ icon.symbol }}
      </div>

      <!-- Gradient Orbs -->
      <div class="absolute top-0 left-0 w-96 h-96 bg-amber-500/10 dark:bg-teal-500/[0.02] rounded-full blur-3xl animate-pulse-slow"></div>
      <div class="absolute bottom-0 right-0 w-80 h-80 bg-yellow-500/10 dark:bg-teal-500/[0.02] rounded-full blur-3xl animate-pulse-slow" style="animation-delay: 2s;"></div>
      <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-amber-400/10 dark:bg-teal-400/[0.02] rounded-full blur-3xl animate-pulse-slow" style="animation-delay: 4s;"></div>
    </div>

    <div class="relative z-10 container mx-auto px-6">
      <!-- Section Header -->
      <div class="text-center mb-20">
        <h2 class="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 dark:text-white leading-[1.05] tracking-tight mb-6 animate-slide-up">
          MY DIGITAL <span class="text-yellow-500 dark:text-teal-400">Skills</span>
        </h2>
        <p class="font-body text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed animate-fade-in" style="animation-delay: 0.2s;">
          Mastering the tools and technologies that power modern digital experiences. 
          From frontend elegance to high-performance backend systems.
        </p>
      </div>

      <!-- Frontend Expertise -->
      <div class="mb-16 animate-fade-in">
        <h3 class="font-heading text-3xl font-bold text-slate-900 dark:text-white text-center mb-8">Frontend Expertise</h3>
        <div class="bg-white/85 dark:bg-slate-800/90 backdrop-blur-md rounded-2xl p-8 shadow-lg border border-slate-200/60 dark:border-slate-700/60 max-w-3xl mx-auto">
          <div class="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            <div
              v-for="tech in frontendTechnologies"
              :key="tech.name"
              class="text-center group cursor-pointer"
              @mouseenter="hoveredTech = tech.name"
              @mouseleave="hoveredTech = null"
            >
              <div class="relative inline-block mb-4">
                <!-- Size Visualization Circle -->
                <div 
                  class="rounded-full mx-auto transition-all duration-500 ease-out flex items-center justify-center shadow-md group-hover:scale-105"
                  :style="{ 
                    width: `${tech.size}px`, 
                    height: `${tech.size}px`,
                    backgroundColor: tech.color + '15',
                    border: '2px solid ' + tech.color
                  }"
                >
                  <img 
                    :src="tech.logo" 
                    :alt="tech.name"
                    class="w-1/2 h-1/2 object-contain transition-transform duration-300 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
              </div>
              <h4 class="font-heading font-bold text-slate-900 dark:text-white mb-1 text-lg group-hover:text-yellow-500 dark:group-hover:text-teal-400 transition-colors">{{ tech.name }}</h4>
              <div class="text-xl font-bold text-blue-600 dark:text-blue-400 mb-1">{{ tech.level }}%</div>
              <div class="font-body text-sm text-slate-500 dark:text-slate-400">{{ tech.experience }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Backend Expertise -->
      <div class="mb-16 animate-fade-in">
        <h3 class="font-heading text-3xl font-bold text-slate-900 dark:text-white text-center mb-8">Backend Expertise</h3>
        <div class="bg-white/85 dark:bg-slate-800/90 backdrop-blur-md rounded-2xl p-8 shadow-lg border border-slate-200/60 dark:border-slate-700/60 max-w-3xl mx-auto">
          <div class="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            <div
              v-for="tech in backendTechnologies"
              :key="tech.name"
              class="text-center group cursor-pointer"
              @mouseenter="hoveredTech = tech.name"
              @mouseleave="hoveredTech = null"
            >
              <div class="relative inline-block mb-4">
                <!-- Size Visualization Circle -->
                <div 
                  class="rounded-full mx-auto transition-all duration-500 ease-out flex items-center justify-center shadow-md group-hover:scale-105"
                  :style="{ 
                    width: `${tech.size}px`, 
                    height: `${tech.size}px`,
                    backgroundColor: tech.color + '15',
                    border: '2px solid ' + tech.color
                  }"
                >
                  <img 
                    :src="tech.logo" 
                    :alt="tech.name"
                    class="w-1/2 h-1/2 object-contain transition-transform duration-300 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
              </div>
              <h4 class="font-heading font-bold text-slate-900 dark:text-white mb-1 text-lg group-hover:text-yellow-500 dark:group-hover:text-teal-400 transition-colors">{{ tech.name }}</h4>
              <div class="text-xl font-bold text-blue-600 dark:text-blue-400 mb-1">{{ tech.level }}%</div>
              <div class="font-body text-sm text-slate-500 dark:text-slate-400">{{ tech.experience }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Databases & Development Tools -->
      <div class="mb-16 animate-fade-in">
        <h3 class="font-heading text-3xl font-bold text-slate-900 dark:text-white text-center mb-8">Databases & Development Tools</h3>
        <div class="bg-white/85 dark:bg-slate-800/90 backdrop-blur-md rounded-2xl p-8 shadow-lg border border-slate-200/60 dark:border-slate-700/60">
          <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div
              v-for="tech in databaseTools"
              :key="tech.name"
              class="text-center group cursor-pointer"
              @mouseenter="hoveredTech = tech.name"
              @mouseleave="hoveredTech = null"
            >
              <div class="relative inline-block mb-4">
                <!-- Size Visualization Circle -->
                <div 
                  class="rounded-full mx-auto transition-all duration-500 ease-out flex items-center justify-center shadow-md group-hover:scale-105"
                  :style="{ 
                    width: `${tech.size}px`, 
                    height: `${tech.size}px`,
                    backgroundColor: tech.color + '15',
                    border: '2px solid ' + tech.color
                  }"
                >
                  <img 
                    :src="tech.logo" 
                    :alt="tech.name"
                    class="w-1/2 h-1/2 object-contain transition-transform duration-300 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
              </div>
              <h4 class="font-heading font-bold text-slate-900 dark:text-white mb-1 text-lg group-hover:text-yellow-500 dark:group-hover:text-teal-400 transition-colors">{{ tech.name }}</h4>
              <div class="text-xl font-bold text-blue-600 dark:text-blue-400 mb-1">{{ tech.level }}%</div>
              <div class="font-body text-sm text-slate-500 dark:text-slate-400">{{ tech.experience }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Continuous Learning -->
      <div class="text-center mt-16 animate-fade-in">
        <div class="bg-white/85 dark:bg-slate-800/90 backdrop-blur-md rounded-2xl p-10 shadow-xl border border-slate-200/60 dark:border-slate-700/60 max-w-4xl mx-auto">
          <h3 class="font-heading text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">Always Learning, Always Growing</h3>
          <p class="font-body text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
            Technology evolves rapidly, and so do I. Currently exploring:
          </p>
          <div class="flex flex-wrap justify-center gap-3">
            <span
              v-for="tech in learningNext"
              :key="tech"
              class="px-5 py-2.5 bg-gradient-to-r from-amber-500/10 to-yellow-500/10 dark:from-teal-500/15 dark:to-teal-600/15 text-amber-700 dark:text-teal-300 rounded-xl font-semibold border border-amber-200/50 dark:border-teal-700/40 hover:border-amber-500 dark:hover:border-teal-500 hover:scale-105 transition-all duration-300 font-heading tracking-wide shadow-sm"
            >
              {{ tech }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const hoveredTech = ref(null)

// Floating icons for background
const floatingIcons = ref([
  { symbol: '{}', x: 10, y: 20, delay: 0, duration: 15 },
  { symbol: '</>', x: 85, y: 30, delay: 2, duration: 18 },
  { symbol: '⚡', x: 25, y: 70, delay: 4, duration: 12 },
  { symbol: '🎨', x: 75, y: 60, delay: 6, duration: 20 },
  { symbol: '🚀', x: 15, y: 50, delay: 8, duration: 16 },
  { symbol: '🔧', x: 90, y: 80, delay: 10, duration: 14 }
])

const frontendTechnologies = [
  {
    name: 'Vue.js',
    level: 90,
    size: 110,
    sizeClass: 'text-white',
    color: '#4FC08D',
    logo: 'https://vuejs.org/images/logo.png',
    experience: '3+ years'
  },
  {
    name: 'React',
    level: 88,
    size: 105,
    sizeClass: 'text-white',
    color: '#61DAFB',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg',
    experience: '3+ years'
  }
]

const backendTechnologies = [
  {
    name: 'Node.js',
    level: 92,
    size: 120, // Largest
    sizeClass: 'text-white',
    color: '#339933',
    logo: 'https://nodejs.org/static/images/logo.svg',
    experience: '3+ years'
  },
  {
    name: 'Golang',
    level: 85,
    size: 100,
    sizeClass: 'text-white',
    color: '#00ADD8',
    logo: 'https://go.dev/images/go-logo-blue.svg',
    experience: '2+ years'
  }
]

const databaseTools = [
  {
    name: 'PostgreSQL',
    level: 88,
    size: 110,
    sizeClass: 'text-white',
    color: '#336791',
    logo: 'https://www.postgresql.org/media/img/about/press/elephant.png',
    experience: '3+ years'
  },
  {
    name: 'Docker',
    level: 80,
    size: 95,
    sizeClass: 'text-white',
    color: '#2496ED',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
    experience: '2+ years'
  },
  {
    name: 'GitHub',
    level: 90,
    size: 105,
    sizeClass: 'text-white',
    color: '#181717',
    logo: 'https://github.com/fluidicon.png',
    experience: '3+ years'
  },
  {
    name: 'MongoDB',
    level: 85,
    size: 100,
    sizeClass: 'text-white',
    color: '#47A248',
    logo: 'https://webimages.mongodb.com/_com_assets/cms/kuyjf3vea2hg34taa-horizontal_default_slate_blue.svg',
    experience: '3+ years'
  }
]

const learningNext = [
  'Advanced Go Concurrency',
  'Kubernetes & Orchestration',
  'Microservices Architecture',
  'GraphQL & Apollo',
  'System Design Best Practices'
]
</script>

<style scoped>
/* Custom Animations */
@keyframes float {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
  }
  50% {
    transform: translateY(-20px) rotate(5deg);
  }
}

.animate-float {
  animation: float 6s ease-in-out infinite;
}

.animate-pulse-slow {
  animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

.animate-scale-up {
  animation: scaleUp 0.6s ease-out;
}

@keyframes scaleUp {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* Smooth transitions */
section * {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f5f9;
}

::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 4px;
}

.dark ::-webkit-scrollbar-track {
  background: #1e293b;
}

.dark ::-webkit-scrollbar-thumb {
  background: #475569;
}
</style>