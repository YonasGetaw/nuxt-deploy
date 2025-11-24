<template>
  <section id="home" class="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
    <!-- Animated Background Elements -->
    <div class="absolute inset-0 overflow-hidden">
      <!-- Floating Particles -->
      <div 
        v-for="(particle, index) in particles" 
        :key="index"
        class="absolute rounded-full bg-gradient-to-r from-blue-400/20 to-purple-400/20"
        :style="{
          width: `${particle.size}px`,
          height: `${particle.size}px`,
          left: `${particle.x}%`,
          top: `${particle.y}%`,
          animation: `float ${particle.duration}s ease-in-out infinite ${particle.delay}s`
        }"
      ></div>

      <!-- Gradient Orbs -->
      <div class="absolute top-1/4 -left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl animate-pulse-slow"></div>
      <div class="absolute bottom-1/4 -right-10 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl animate-pulse-slow" style="animation-delay: 2s;"></div>
      <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-400/10 rounded-full blur-3xl animate-pulse-slow" style="animation-delay: 4s;"></div>

      <!-- Grid Background -->
      <div class="absolute inset-0 opacity-10">
        <div class="absolute inset-0" style="background-image: linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px); background-size: 50px 50px;"></div>
      </div>
    </div>

    <div class="relative z-10 container mx-auto px-6">
      <div class="grid lg:grid-cols-2 gap-16 items-center">
        <!-- Text Content -->
        <div class="text-center lg:text-left space-y-8">
          <!-- Main Heading -->
          <div class="space-y-4">
            <h1 class="text-5xl md:text-7xl lg:text-8xl font-bold text-slate-900 dark:text-white leading-tight">
              <span class="block animate-slide-up" style="animation-delay: 0.1s;">Hello, I'm</span>
              <span class="block animate-slide-up" style="animation-delay: 0.3s;">
                <span class="bg-gradient-to-r from-pink-600 via-amber-600 to-cyan-600 bg-clip-text text-transparent animate-gradient">
                 Yonas Getaw
                </span>
              </span>
            </h1>
            
            <!-- Animated Title -->
            <div class="h-20 overflow-hidden">
              <div class="text-2xl md:text-3xl lg:text-4xl font-semibold text-slate-600 dark:text-slate-400 animate-fade-in" style="animation-delay: 0.8s;">
                <span class="inline-block mr-2">I build</span>
                <span class="inline-block min-w-[200px] text-blue-600 dark:text-blue-400">
                  {{ currentText }}<span class="typing-cursor">|</span>
                </span>
              </div>
            </div>
          </div>

          <!-- Description -->
          <p class="text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl animate-fade-in" style="animation-delay: 1.2s;">
            A passionate <span class="font-semibold text-blue-600 dark:text-blue-400">Full Stack Developer</span> crafting digital experiences that blend beautiful design with cutting-edge technology. I turn complex problems into simple, elegant solutions.
          </p>

          <!-- Stats -->
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-2xl animate-fade-in" style="animation-delay: 1.4s;">
            <div 
              v-for="stat in stats" 
              :key="stat.label"
              class="text-center p-4 rounded-2xl bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 hover:scale-105 transition-transform duration-300 group"
            >
              <div class="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">{{ stat.value }}</div>
              <div class="text-sm text-slate-600 dark:text-slate-400 mt-1">{{ stat.label }}</div>
            </div>
          </div>

          <!-- CTA Buttons -->
          <div class="flex flex-col sm:flex-row gap-4 animate-fade-in" style="animation-delay: 1.6s;">
            <button 
              @click="scrollToContact"
              class="group relative overflow-hidden bg-gradient-to-r from-pink-600 to-amber-600 hover:from-blue-700 hover:to-pink-700 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-2xl shadow-lg"
            >
              <div class="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              <span class="relative flex items-center justify-center space-x-2">
                <span>See Skills</span>
                <span class="transform group-hover:translate-x-1 transition-transform duration-300">🚀</span>
              </span>
            </button>

            <button 
              @click="scrollToWork"
              class="group border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 px-8 py-4 rounded-2xl font-semibold transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2"
            >
              <span>View My Services</span>
              <span class="transform group-hover:translate-x-1 transition-transform duration-300">↓</span>
            </button>
          </div>

          <!-- Social Proof -->
          <div class="flex items-center justify-center lg:justify-start space-x-6 pt-8 animate-fade-in" style="animation-delay: 1.8s;">
            <div class="flex items-center space-x-3 text-slate-600 dark:text-slate-400">
              <div class="flex -space-x-2">
                <div 
                  v-for="n in 3" 
                  :key="n"
                  class="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full border-2 border-white dark:border-slate-800 flex items-center justify-center text-white text-xs font-bold"
                >
                  {{ n }}
                </div>
              </div>
              <div class="text-sm">
                Trusted by <span class="font-semibold text-slate-900 dark:text-white">7+</span> clients worldwide
              </div>
            </div>
          </div>
        </div>

        <!-- Profile Visual -->
        <div class="relative animate-scale-up" style="animation-delay: 0.5s;">
          <!-- Main Card -->
          <div class="relative max-w-md mx-auto">
            <!-- Background Glow -->
            <div class="absolute -inset-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl blur-3xl opacity-20 animate-pulse-slow"></div>
            
            <!-- Profile Image Container -->
            <div class="relative bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20 dark:border-slate-700/50">
              <!-- Profile Image -->
              <div class="relative w-64 h-64 mx-auto rounded-2xl overflow-hidden border-4 border-white dark:border-slate-700 shadow-2xl group">
                <img 
                  src="/images/yonas.png" 
                  alt="Yonas Getaw"
                  class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              <!-- Floating Elements -->
              <div class="absolute -top-4 -right-4">
                <div class="relative group">
                  <div class="w-16 h-16 bg-yellow-400 rounded-2xl flex items-center justify-center shadow-lg animate-bounce-slow hover:scale-110 transition-transform duration-300 cursor-pointer">
                    <span class="text-2xl">🏆</span>
                  </div>
                  <div class="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                    3+ Years Experience
                    <div class="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-slate-900"></div>
                  </div>
                </div>
              </div>

              <div class="absolute -bottom-4 -left-4">
                <div class="relative group">
                  <div class="w-14 h-14 bg-green-400 rounded-2xl flex items-center justify-center shadow-lg animate-bounce-slow hover:scale-110 transition-transform duration-300 cursor-pointer" style="animation-delay: 0.5s;">
                    <span class="text-xl">💡</span>
                  </div>
                  <div class="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                    7+ Projects
                    <div class="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-slate-900"></div>
                  </div>
                </div>
              </div>

              <!-- Tech Stack with REAL Logos -->
              <div class="mt-8 p-4 bg-slate-100/50 dark:bg-slate-700/50 rounded-2xl backdrop-blur-sm">
                <h4 class="text-sm font-semibold text-slate-900 dark:text-white mb-3 text-center">Currently Working With</h4>
                <div class="flex justify-center space-x-3">
                  <div 
                    v-for="tech in currentTech" 
                    :key="tech.name"
                    class="group relative"
                  >
                    <div class="w-10 h-10 rounded-xl bg-white dark:bg-slate-600 shadow-md flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <img 
                        :src="tech.logo" 
                        :alt="tech.name"
                        class="w-6 h-6"
                      />
                    </div>
                    <div class="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                      {{ tech.name }}
                      <div class="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-slate-900"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Floating Code Elements -->
            <div class="absolute -bottom-8 -right-8 w-24 h-24 bg-blue-500/10 rounded-2xl backdrop-blur-sm border border-blue-500/20 flex items-center justify-center animate-float">
              <div class="text-blue-600 dark:text-blue-400 font-mono text-sm rotate-12">
                { ... }
              </div>
            </div>

            <div class="absolute -top-8 -left-8 w-20 h-20 bg-purple-500/10 rounded-2xl backdrop-blur-sm border border-purple-500/20 flex items-center justify-center animate-float" style="animation-delay: 1s;">
              <div class="text-purple-600 dark:text-purple-400 font-mono text-sm -rotate-12">
                &lt;/&gt;
              </div>
            </div>
          </div>

          <!-- Scroll Indicator -->
          <div class="absolute -bottom-20 left-1/2 transform -translate-x-1/2 animate-bounce">
            <button 
              @click="scrollToAbout"
              class="flex flex-col items-center space-y-2 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300 group"
            >
              <span class="text-sm">Explore More</span>
              <div class="w-6 h-10 border-2 border-slate-400 dark:border-slate-600 rounded-full flex justify-center group-hover:border-blue-500 transition-colors duration-300">
                <div class="w-1 h-3 bg-slate-400 dark:bg-slate-600 rounded-full mt-2 group-hover:bg-blue-500 animate-bounce transition-colors duration-300"></div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Background Pattern -->
    <div class="absolute inset-0 opacity-5">
      <div class="absolute inset-0" style="
        background-image: radial-gradient(circle at 1px 1px, rgba(0,0,0,0.1) 1px, transparent 0);
        background-size: 50px 50px;
      "></div>
    </div>
  </section>
</template>

<script setup>
// Reactive data
const particles = ref([])
const currentText = ref('')
const typingTexts = [
  'amazing websites',
  'scalable apps', 
  'digital experiences',
  'modern solutions',
  'creative designs',
  'fast applications'
]
let currentIndex = 0
let charIndex = 0
let isDeleting = false
let typingTimeout

// Content data
const stats = [
  { value: '7+', label: 'Projects Done' },
  { value: '3+', label: 'Years Experience' },
  { value: '3+', label: 'Happy Clients' },
  { value: '99%', label: 'Success Rate' }
]

// Updated with REAL logos
const currentTech = [
  { 
    name: 'Vue.js', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg' 
  },
  { 
    name: 'Nuxt.js', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nuxtjs/nuxtjs-original.svg' 
  },
  { 
    name: 'TypeScript', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' 
  },
  { 
    name: 'Tailwind', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg' 
  }
]

// Methods
const scrollToContact = () => {
  document.querySelector('#skill')?.scrollIntoView({
    behavior: 'smooth'
  })
}

const scrollToWork = () => {
  document.querySelector('#services')?.scrollIntoView({
    behavior: 'smooth'
  })
}

const scrollToAbout = () => {
  document.querySelector('#about')?.scrollIntoView({
    behavior: 'smooth'
  })
}

// Typewriter effect
const typeText = () => {
  const current = typingTexts[currentIndex]
  
  if (isDeleting) {
    // Deleting text
    currentText.value = current.substring(0, charIndex - 1)
    charIndex--
  } else {
    // Typing text
    currentText.value = current.substring(0, charIndex + 1)
    charIndex++
  }

  if (!isDeleting && charIndex === current.length) {
    // Pause at end of word
    isDeleting = true
    typingTimeout = setTimeout(typeText, 2000)
  } else if (isDeleting && charIndex === 0) {
    // Move to next word
    isDeleting = false
    currentIndex = (currentIndex + 1) % typingTexts.length
    typingTimeout = setTimeout(typeText, 500)
  } else {
    // Continue typing/deleting
    const typeSpeed = isDeleting ? 50 : 100
    typingTimeout = setTimeout(typeText, typeSpeed)
  }
}

// Generate particles
const generateParticles = () => {
  const particleCount = 15
  for (let i = 0; i < particleCount; i++) {
    particles.value.push({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 20 + 10,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 5
    })
  }
}

// Initialize
onMounted(() => {
  generateParticles()
  // Start typewriter effect after a short delay
  setTimeout(typeText, 1000)
})

// Cleanup
onUnmounted(() => {
  if (typingTimeout) {
    clearTimeout(typingTimeout)
  }
})
</script>

<style scoped>
/* Custom Animations */
@keyframes float {
  0%, 100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-20px) rotate(10deg);
  }
}

@keyframes gradient {
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}

.typing-cursor {
  animation: blink 1s infinite;
}

@keyframes blink {
  0%, 50% {
    opacity: 1;
  }
  51%, 100% {
    opacity: 0;
  }
}

.animate-gradient {
  background-size: 200% 200%;
  animation: gradient 3s ease infinite;
}

.animate-float {
  animation: float 6s ease-in-out infinite;
}

.animate-bounce-slow {
  animation: bounce 3s infinite;
}

.animate-pulse-slow {
  animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

/* Custom scrollbar for the entire page */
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

::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}

.dark ::-webkit-scrollbar-track {
  background: #1e293b;
}

.dark ::-webkit-scrollbar-thumb {
  background: #475569;
}

.dark ::-webkit-scrollbar-thumb:hover {
  background: #64748b;
}

/* Smooth transitions */
section * {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
</style>