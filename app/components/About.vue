<template>
  <section id="about" class="relative py-20 overflow-hidden bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
    <!-- Geometric Background -->
    <div class="absolute inset-0 overflow-hidden">
      <!-- Animated Shapes -->
      <div class="absolute top-10 left-10 w-32 h-32 border-2 border-blue-200 dark:border-blue-800 rounded-full animate-pulse-slow"></div>
      <div class="absolute top-40 right-20 w-24 h-24 border-2 border-purple-200 dark:border-purple-800 rounded-full animate-pulse-slow" style="animation-delay: 1s;"></div>
      <div class="absolute bottom-20 left-1/4 w-40 h-40 border-2 border-cyan-200 dark:border-cyan-800 rounded-full animate-pulse-slow" style="animation-delay: 2s;"></div>
      
      <!-- Subtle Grid Pattern -->
      <div class="absolute inset-0 opacity-5">
        <div class="absolute inset-0" style="
          background-image: linear-gradient(45deg, transparent 49%, currentColor 50%, transparent 51%);
          background-size: 50px 50px;
        "></div>
      </div>
    </div>

    <div class="relative z-10 container mx-auto px-6">
      <!-- Header with Creative Layout -->
      <div class="text-center mb-16">
        <div class="inline-block relative mb-8">
          <div class="absolute -inset-4 bg-blue-500/10 rounded-2xl transform rotate-3 animate-pulse"></div>
          <h2 class="relative text-6xl md:text-7xl font-black text-slate-900 dark:text-white">
            ABOUT
            <span class="block text-4xl md:text-5xl text-pink-600 dark:text-pink-600 mt-2">YONAS GETAW</span>
          </h2>
        </div>
        <p class="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Building the future, one line of code at a time. 
          <span class="font-semibold text-blue-600 dark:text-blue-400">Digital artisan</span> crafting experiences that matter.
        </p>
      </div>

      <!-- Creative Layout Grid -->
      <div class="grid lg:grid-cols-3 gap-8 mb-16">
        <!-- Left Column - Image & Stats -->
        <div class="lg:col-span-1 space-y-8">
          <!-- Creative Image Card -->
          <div class="relative group">
            <!-- Background Shape -->
            <div class="absolute -inset-4 bg-gradient-to-br from-blue-500 to-purple-500 rounded-3xl transform rotate-3 opacity-20 group-hover:rotate-6 transition-transform duration-500"></div>
            
            <!-- Main Image -->
            <div class="relative bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-2xl border border-slate-200 dark:border-slate-700">
              <div class="aspect-square rounded-2xl overflow-hidden border-4 border-white dark:border-slate-700 shadow-lg">
                <img 
                  src="/images/yonas.png" 
                  alt="Yonas Getaw"
                  class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              
              <!-- Floating Elements -->
              <div class="absolute -top-3 -right-3">
                <div class="w-12 h-12 bg-yellow-400 rounded-2xl flex items-center justify-center shadow-lg animate-bounce">
                  <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <!-- Quick Stats -->
          <div class="grid grid-cols-2 gap-4">
            <div 
              v-for="stat in quickStats" 
              :key="stat.label"
              class="text-center p-4 rounded-2xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 hover:scale-105 transition-transform duration-300 group"
            >
              <div class="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-1">{{ stat.value }}</div>
              <div class="text-xs text-slate-600 dark:text-slate-400 uppercase tracking-wide">{{ stat.label }}</div>
            </div>
          </div>
        </div>

        <!-- Middle Column - Main Content -->
        <div class="lg:col-span-2 space-y-8">
          <!-- Introduction Card -->
          <div class="bg-white dark:bg-slate-800 rounded-3xl p-8 shadow-2xl border border-slate-200 dark:border-slate-700">
            <h3 class="text-3xl font-bold text-slate-900 dark:text-white mb-6 flex items-center">
              <span class="w-3 h-3 bg-green-500 rounded-full mr-3 animate-pulse"></span>
              The Creative Mind Behind the Code
            </h3>
            
            <div class="space-y-4 text-slate-600 dark:text-slate-400 leading-relaxed">
              <p>
                I'm not just a developer – I'm a <span class="font-semibold text-blue-600 dark:text-blue-400">digital problem-solver</span> with a passion for creating elegant solutions to complex challenges. With over 5 years in the industry, I've mastered the art of turning ideas into interactive realities.
              </p>

              <p>
                My approach combines <span class="font-semibold text-purple-600 dark:text-purple-400">technical expertise</span> with creative thinking. I believe that great code should not only work flawlessly but also tell a story and create an experience that users love.
              </p>

              <p>
                When I'm not immersed in code, you'll find me exploring the latest tech trends, contributing to open-source projects, or sharing knowledge with the next generation of developers through mentoring and workshops.
              </p>
            </div>
          </div>

          <!-- Skills & Expertise -->
          <div class="grid md:grid-cols-2 gap-6">
            <!-- Technical Skills -->
            <div class="bg-gradient-to-br from-pink-500 to-rose-800 rounded-3xl p-6 text-white">
              <h4 class="text-xl font-bold mb-4 flex items-center">
                <svg class="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
                Technical Expertise
              </h4>
              <div class="space-y-3">
                <div 
                  v-for="skill in technicalSkills" 
                  :key="skill.name"
                  class="flex items-center justify-between group cursor-pointer"
                  @mouseenter="activeSkill = skill.name"
                >
                  <span class="text-sm font-medium">{{ skill.name }}</span>
                  <div class="w-16 h-2 bg-white/30 rounded-full overflow-hidden">
                    <div 
                      class="h-full bg-white rounded-full transition-all duration-1000"
                      :style="{ width: '0%' }"
                      ref="skillBars"
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Creative Skills -->
            <div class="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700">
              <h4 class="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center">
                <svg class="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                </svg>
                Creative Strengths
              </h4>
              <div class="space-y-3">
                <div 
                  v-for="skill in creativeSkills" 
                  :key="skill.name"
                  class="flex items-center space-x-3 group cursor-pointer"
                  @mouseenter="activeSkill = skill.name"
                >
                  <div class="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <img 
                      :src="skill.logo" 
                      :alt="skill.name"
                      class="w-4 h-4 object-contain"
                    />
                  </div>
                  <span class="text-sm font-medium text-slate-700 dark:text-slate-300">{{ skill.name }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Timeline in Cards -->
      <div class="mb-16">
        <h3 class="text-3xl font-bold text-slate-900 dark:text-white text-center mb-8">My Journey</h3>
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div 
            v-for="(journey, index) in journeyCards" 
            :key="index"
            class="group relative cursor-pointer"
            @mouseenter="activeJourney = index"
          >
            <!-- Background Effect -->
            <div class="absolute -inset-2 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
            
            <!-- Main Card -->
            <div class="relative bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 group-hover:scale-105 transition-transform duration-500">
              <!-- Number Badge -->
              <div class="absolute -top-3 -left-3 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold shadow-lg">
                {{ index + 1 }}
              </div>
              
              <div class="w-12 h-12 mb-4 flex items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30">
                <img 
                  :src="journey.logo" 
                  :alt="journey.title"
                  class="w-6 h-6 object-contain"
                />
              </div>
              <h4 class="font-bold text-slate-900 dark:text-white mb-2">{{ journey.year }}</h4>
              <h5 class="text-blue-600 dark:text-blue-400 font-semibold mb-2">{{ journey.title }}</h5>
              <p class="text-slate-600 dark:text-slate-400 text-sm">{{ journey.description }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Tech Stack Showcase -->
      <div class="text-center">
        <h3 class="text-3xl font-bold text-slate-900 dark:text-white mb-12">Tech Stack</h3>
        
        <!-- Animated Tech Carousel -->
        <div class="relative overflow-hidden py-8">
          <div class="flex space-x-8 animate-scroll">
            <div 
              v-for="tech in techStack" 
              :key="tech.name"
              class="flex items-center space-x-3 px-6 py-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-110 flex-shrink-0"
            >
              <img 
                :src="tech.logo" 
                :alt="tech.name"
                class="w-8 h-8 object-contain"
              />
              <span class="font-semibold text-slate-700 dark:text-slate-300">{{ tech.name }}</span>
            </div>
            <!-- Duplicate for seamless loop -->
            <div 
              v-for="tech in techStack" 
              :key="`${tech.name}-dup`"
              class="flex items-center space-x-3 px-6 py-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-110 flex-shrink-0"
            >
              <img 
                :src="tech.logo" 
                :alt="tech.name"
                class="w-8 h-8 object-contain"
              />
              <span class="font-semibold text-slate-700 dark:text-slate-300">{{ tech.name }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Call to Action -->
      <div class="text-center mt-16">
        <button 
          @click="scrollToContact"
          class="inline-flex items-center px-8 py-4 bg-gradient-to-r from-pink-500 to-amber-600 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
        >
          <span>Let's Work Together</span>
          <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
          </svg>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
// Reactive data
const activeSkill = ref(null)
const activeJourney = ref(null)
const skillBars = ref([])

// Content data
const quickStats = [
  { value: '6+', label: 'Projects' },
  { value: '5+', label: 'Years' },
  { value: '3+', label: 'Clients' },
  { value: '99%', label: 'Dedication' }
]

const technicalSkills = [
  { name: 'Vue.js', level: 90 },
  { name: 'React', level: 85 },
  { name: 'golang', level: 80 },
  { name: 'Node.js', level: 75 },
  { name: 'Python', level: 70 }
]

const creativeSkills = [
  { 
    name: 'UI/UX Design', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' 
  },
  { 
    name: 'Product Strategy', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/trello/trello-plain.svg' 
  },
  { 
    name: 'User Research', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg' 
  },
  { 
    name: 'Prototyping', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/invision/invision-original.svg' 
  },
  { 
    name: 'Brand Identity', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/adobeillustrator/adobeillustrator-plain.svg' 
  }
]

const journeyCards = [
  {
    year: '2019',
    title: 'The Beginning',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
    description: 'Started my journey in web development with curiosity and passion'
  },
  {
    year: '2020',
    title: 'First Breakthrough',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
    description: 'Landed first professional role and started building real-world applications'
  },
  {
    year: '2022',
    title: 'Senior Level',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg',
    description: 'Promoted to senior developer, leading teams and complex projects'
  },
  {
    year: '2024',
    title: 'Future Vision',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ai/ai-original.svg',
    description: 'Pushing boundaries with AI and next-gen web technologies'
  }
]

const techStack = [
  { 
    name: 'Vue.js', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg' 
  },
  { 
    name: 'Nuxt.js', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nuxtjs/nuxtjs-original.svg' 
  },
  { 
    name: 'React', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' 
  },
  { 
    name: 'TypeScript', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' 
  },
  {
    name: "Tailwind CSS",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg"
  },
  { 
    name: 'Node.js', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' 
  },
  { 
    name: 'Python', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' 
  },
  { 
    name: 'MongoDB', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' 
  },
  { 
    name: 'PostgreSQL', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' 
  },
  { 
    name: 'AWS', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg' 
  },
  { 
    name: 'Docker', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' 
  },
  { 
    name: 'Git', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' 
  }
]

// Methods
const scrollToContact = () => {
  document.querySelector('#contact')?.scrollIntoView({
    behavior: 'smooth'
  })
}

// Animate skill bars on mount
onMounted(() => {
  setTimeout(() => {
    skillBars.value.forEach((bar, index) => {
      if (bar) {
        bar.style.width = `${technicalSkills[index].level}%`
      }
    })
  }, 500)
})
</script>

<style scoped>
/* Custom Animations */
@keyframes scroll {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

.animate-scroll {
  animation: scroll 30s linear infinite;
}

.animate-pulse-slow {
  animation: pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

.animate-bounce-slow {
  animation: bounce 2s infinite;
}

/* Hover effects */
.group:hover .group-hover\:rotate-6 {
  transform: rotate(6deg);
}

/* Smooth transitions */
section * {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: #f1f5f9;
}

::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 3px;
}

.dark ::-webkit-scrollbar-track {
  background: #1e293b;
}

.dark ::-webkit-scrollbar-thumb {
  background: #475569;
}
</style>