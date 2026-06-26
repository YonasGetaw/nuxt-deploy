<template>
  <section id="home" class="relative min-h-screen flex items-center justify-center overflow-hidden bg-white dark:bg-slate-950 border-b border-slate-200/60 dark:border-slate-800/60">
    <!-- Animated Background Elements -->
    <div class="absolute inset-0 overflow-hidden">
      <!-- Floating Particles -->
      <div 
        v-for="(particle, index) in particles" 
        :key="index"
        class="absolute rounded-full bg-gradient-to-r from-amber-400/10 to-yellow-400/10 dark:from-teal-400/5 dark:to-teal-500/5"
        :style="{
          width: `${particle.size}px`,
          height: `${particle.size}px`,
          left: `${particle.x}%`,
          top: `${particle.y}%`,
          animation: `float ${particle.duration}s ease-in-out infinite ${particle.delay}s`
        }"
      ></div>

      <!-- Gradient Orbs -->
      <div class="absolute top-1/4 -left-10 w-72 h-72 bg-amber-400/10 dark:bg-teal-400/[0.02] rounded-full blur-3xl animate-pulse-slow"></div>
      <div class="absolute bottom-1/4 -right-10 w-96 h-96 bg-yellow-400/10 dark:bg-teal-400/[0.02] rounded-full blur-3xl animate-pulse-slow" style="animation-delay: 2s;"></div>
      <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-amber-500/10 dark:bg-teal-500/[0.02] rounded-full blur-3xl animate-pulse-slow" style="animation-delay: 4s;"></div>

      <!-- Grid Background -->
      <div class="absolute inset-0 opacity-10">
        <div class="absolute inset-0" style="background-image: linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px); background-size: 50px 50px;"></div>
      </div>
    </div>

    <div class="relative z-10 container mx-auto px-6 pt-32 lg:pt-16 pb-12">
      <div class="grid lg:grid-cols-2 gap-12 items-center">
        <!-- Text Content -->
        <div class="text-center lg:text-left space-y-8">
          <!-- Main Heading -->
          <br>
          <div class="space-y-4">
            <div class="inline-flex items-center space-x-2.5 px-4 py-2 rounded-2xl bg-amber-50/80 dark:bg-slate-800/60 border border-amber-100/80 dark:border-slate-700/40 text-amber-600 dark:text-teal-400 font-semibold text-sm tracking-wide uppercase animate-fade-in shadow-sm">
              <span class="relative flex h-2.5 w-2.5">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500"></span>
              </span>

              <span>hello ,i'm</span>
            </div>
            <h1 class="text-4xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-none mt-2">
              <span class="bg-yellow-500 dark:bg-teal-400 bg-clip-text text-transparent animate-gradient">
                Yonas Getaw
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
            A passionate <span class="font-semibold text-green-600 dark:text-blue-400">Full Stack Developer</span> crafting digital experiences that blend beautiful design with cutting-edge technology. I turn complex problems into simple, elegant solutions.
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
              class="group relative overflow-hidden bg-yellow-500 dark:bg-teal-500 hover:from-blue-700 hover:to-yellow-600 dark:hover:to-teal-600 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-2xl shadow-lg"
            >
              <div class="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              <span class="relative flex items-center justify-center space-x-2">
                <span>See Skills</span>
                <!-- <span class="transform group-hover:translate-x-1 transition-transform duration-300">🚀</span> -->
              </span>
            </button>
          </div>
        </div>

        <!-- Cover Image - Clean & Blending with Background -->
        <div class="relative animate-scale-up flex items-center justify-center" style="animation-delay: 0.5s;">
          <div class="relative w-full max-w-md mx-auto">
            <!-- Glow behind image -->
            <div class="absolute -inset-8 bg-gradient-to-br from-yellow-400/30 via-amber-500/20 to-amber-600/15 dark:from-teal-400/10 dark:via-teal-500/5 dark:to-transparent rounded-full blur-3xl animate-pulse-slow"></div>
            <div class="absolute -inset-4 bg-gradient-to-tr from-amber-400/15 to-yellow-500/10 dark:from-teal-400/5 dark:to-transparent rounded-full blur-2xl animate-pulse-slow" style="animation-delay: 2s;"></div>

            <!-- Main Image -->
            <div class="relative group">
              <img 
                src="/images/yonas.jpg" 
                alt="Yonas Getaw"
                class="relative w-full h-auto max-h-[450px] object-contain drop-shadow-2xl transform group-hover:scale-105 transition-transform duration-700 z-10 mx-auto"
              />
              <!-- Subtle gradient fade at the bottom to blend with background -->
              <div class="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white via-white/60 to-transparent dark:from-slate-950 dark:via-slate-950/60 z-20 pointer-events-none"></div>
            </div>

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

const currentTech = [
  { name: 'Vue.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg' },
  { name: 'Nuxt.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nuxtjs/nuxtjs-original.svg' },
  { name: 'TypeScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
  { name: 'Tailwind', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg' }
]

// Methods
const scrollToContact = () => {
  document.querySelector('#skills')?.scrollIntoView({
    behavior: 'smooth'
  })
}

const scrollToWork = () => {
  document.querySelector('#services')?.scrollIntoView({
    behavior: 'smooth'
  })
}

// Typewriter effect
const typeText = () => {
  const current = typingTexts[currentIndex]
  
  if (isDeleting) {
    currentText.value = current.substring(0, charIndex - 1)
    charIndex--
  } else {
    currentText.value = current.substring(0, charIndex + 1)
    charIndex++
  }

  if (!isDeleting && charIndex === current.length) {
    isDeleting = true
    typingTimeout = setTimeout(typeText, 2000)
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false
    currentIndex = (currentIndex + 1) % typingTexts.length
    typingTimeout = setTimeout(typeText, 500)
  } else {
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