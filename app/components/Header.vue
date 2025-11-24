<template>
  <header 
    ref="headerEl"
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
    :class="{
      'bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-800/50 py-4': !isAtTop,
      'bg-transparent py-6': isAtTop
    }"
  >
    <div class="container mx-auto px-6">
      <div class="flex items-center justify-between">
        <!-- Logo -->
        <div class="flex items-center space-x-3">
          <button 
            @click="scrollToTop"
            class="group relative flex items-center space-x-3"
          >
            <!-- Animated Logo -->
            <div class="relative">
              <div class="w-12 h-12 bg-gradient-to-br from-pink-500 to-amber-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-500 group-hover:scale-105">
                <span class="text-white font-bold text-lg">YG</span>
              </div>
              <!-- Pulsing Ring -->
              <div class="absolute -inset-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-1000"></div>
            </div>
            
            <!-- Logo Text -->
            <div class="hidden sm:block">
              <h1 class="text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                Yonas Getaw
              </h1>
              <p class="text-sm text-slate-600 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-300 transition-colors duration-300">
                Full Stack Developer
              </p>
            </div>
          </button>
        </div>

        <!-- Desktop Navigation -->
        <nav class="hidden lg:flex items-center space-x-1">
          <a
            v-for="(nav, index) in navigation"
            :key="nav.name"
            :href="nav.href"
            @click.prevent="navigateToSection(nav.href)"
            class="group relative px-4 py-2 rounded-xl font-serif text-3xl transition-all duration-300 cursor-pointer"
            :class="{
              'text-blue-600  dark:text-blue-400': activeSection === nav.href.slice(1),
              'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white': activeSection !== nav.href.slice(1)
            }"
            @mouseenter="hoveredNav = nav.href"
            @mouseleave="hoveredNav = null"
          >
            <!-- Animated Background -->
            <div 
              class="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              :class="{
                'opacity-100': activeSection === nav.href.slice(1) || hoveredNav === nav.href
              }"
            ></div>
            
            <!-- Animated Dot -->
            <div 
              class="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300"
              :class="{
                'opacity-100': activeSection === nav.href.slice(1),
                'scale-150': hoveredNav === nav.href
              }"
            ></div>

            <span class="relative z-10 font-medium text-sm tracking-wide">
              {{ nav.name }}
            </span>

            <!-- Hover Animation Line -->
            <div 
              class="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300 group-hover:w-full"
              :class="{
                'w-full': activeSection === nav.href.slice(1)
              }"
            ></div>
          </a>
        </nav>

        <!-- Right Side Actions -->
        <div class="flex items-center space-x-4">
          <!-- ULTIMATE Theme Toggle -->
          <button
            @click="toggleTheme"
            class="group relative w-14 h-14 flex items-center justify-center transition-all duration-500 hover:scale-110"
            aria-label="Toggle dark mode"
          >
            <!-- Outer Glow Ring -->
            <div class="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <!-- Main Container -->
            <div class="relative w-12 h-12 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800 rounded-2xl shadow-2xl border border-slate-300/50 dark:border-slate-600/50 backdrop-blur-xl flex items-center justify-center transition-all duration-500 group-hover:shadow-3xl">
              
              <!-- Sun & Moon Icons Container -->
              <div class="relative w-6 h-6">
                
                <!-- Sun Icon (Light Mode) -->
                <svg 
                  v-if="!isDark" 
                  class="w-6 h-6 text-yellow-500 transform transition-all duration-700 group-hover:rotate-180 group-hover:scale-110" 
                  fill="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <!-- Sun Core -->
                  <circle cx="12" cy="12" r="4" fill="currentColor"/>
                  <!-- Sun Rays -->
                  <g fill="currentColor">
                    <path d="M12 5L12 3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    <path d="M12 21L12 19" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    <path d="M5 12L3 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    <path d="M21 12L19 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    <path d="M6.34 6.34L4.93 4.93" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    <path d="M17.66 17.66L19.07 19.07" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    <path d="M17.66 6.34L19.07 4.93" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    <path d="M6.34 17.66L4.93 19.07" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                  </g>
                </svg>

                <!-- Moon Icon (Dark Mode) -->
                <svg 
                  v-else 
                  class="w-6 h-6 text-blue-400 transform transition-all duration-700 group-hover:rotate-12 group-hover:scale-110" 
                  fill="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <!-- Moon Body -->
                  <path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" fill="currentColor"/>
                  <!-- Stars -->
                  <circle cx="17" cy="7" r="0.5" fill="white" class="animate-pulse"/>
                  <circle cx="14" cy="5" r="0.3" fill="white" class="animate-pulse" style="animation-delay: 0.2s;"/>
                  <circle cx="19" cy="9" r="0.4" fill="white" class="animate-pulse" style="animation-delay: 0.4s;"/>
                </svg>

              </div>

              <!-- Floating Particles -->
              <div class="absolute inset-0 pointer-events-none">
                <!-- Light Mode Particles -->
                <template v-if="!isDark">
                  <div 
                    class="absolute w-1 h-1 bg-yellow-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style="top: 20%; left: 25%; animation: float 3s ease-in-out infinite;"
                  ></div>
                  <div 
                    class="absolute w-0.5 h-0.5 bg-yellow-300 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style="top: 70%; left: 75%; animation: float 4s ease-in-out infinite 1s;"
                  ></div>
                </template>
                
                <!-- Dark Mode Stars -->
                <template v-else>
                  <div 
                    class="absolute w-0.5 h-0.5 bg-blue-200 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style="top: 30%; left: 70%; animation: twinkle 2s ease-in-out infinite;"
                  ></div>
                  <div 
                    class="absolute w-0.3 h-0.3 bg-blue-300 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style="top: 60%; left: 30%; animation: twinkle 3s ease-in-out infinite 0.5s;"
                  ></div>
                </template>
              </div>

            </div>

            <!-- Active State Pulse -->
            <div 
              class="absolute inset-0 border-2 border-yellow-400/30 dark:border-blue-400/30 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              :class="{
                'animate-pulse': !isDark,
                'animate-pulse-slow': isDark
              }"
            ></div>

          </button>

          <!-- CTA Button -->
          <button
            @click="navigateToSection('#contact')"
            class="relative group hidden md:block"
          >
            <div class="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
            <div class="relative px-6 py-3 bg-gradient-to-r from-pink-500 to-amber-600 text-white font-semibold rounded-xl transition-all duration-300 group-hover:scale-105 group-hover:shadow-xl">
              <span class="flex items-center space-x-2">
                <span>Let's Talk</span>
                <span class="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
              </span>
            </div>
          </button>

          <!-- Mobile Menu Button -->
          <button
            @click="toggleMobileMenu"
            class="lg:hidden relative w-10 h-10 flex flex-col items-center justify-center space-y-1.5 group"
          >
            <div 
              class="w-6 h-0.5 bg-slate-700 dark:bg-slate-300 rounded-full transition-all duration-300"
              :class="{
                'rotate-45 translate-y-2': isMobileMenuOpen,
                'group-hover:bg-blue-500': !isMobileMenuOpen
              }"
            ></div>
            <div 
              class="w-6 h-0.5 bg-slate-700 dark:bg-slate-300 rounded-full transition-all duration-300"
              :class="{
                'opacity-0': isMobileMenuOpen,
                'group-hover:bg-blue-500': !isMobileMenuOpen
              }"
            ></div>
            <div 
              class="w-6 h-0.5 bg-slate-700 dark:bg-slate-300 rounded-full transition-all duration-300"
              :class="{
                '-rotate-45 -translate-y-2': isMobileMenuOpen,
                'group-hover:bg-blue-500': !isMobileMenuOpen
              }"
            ></div>
          </button>
        </div>
      </div>

      <!-- Mobile Menu -->
      <div
        v-if="isMobileMenuOpen"
        class="lg:hidden absolute top-full left-0 right-0 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-800/50 mt-4 rounded-b-3xl shadow-2xl animate-slide-down"
      >
        <div class="container mx-auto px-6 py-6">
          <nav class="space-y-2">
            <a
              v-for="(nav, index) in navigation"
              :key="nav.name"
              :href="nav.href"
              @click.prevent="navigateToSection(nav.href)"
              class="group flex items-center space-x-4 p-4 rounded-2xl transition-all duration-300 cursor-pointer"
              :class="{
                'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400': activeSection === nav.href.slice(1),
                'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50': activeSection !== nav.href.slice(1)
              }"
            >
              <!-- Animated Icon -->
              <div 
                class="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                :class="{
                  'bg-blue-500 text-white': activeSection === nav.href.slice(1),
                  'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/30': activeSection !== nav.href.slice(1)
                }"
              >
                <span class="text-sm">{{ nav.icon }}</span>
              </div>
              
              <div class="flex-1">
                <div class="font-medium text-lg">{{ nav.name }}</div>
                <div class="text-sm opacity-60">{{ nav.description }}</div>
              </div>

              <!-- Arrow Indicator -->
              <div class="transform group-hover:translate-x-1 transition-transform duration-300">
                →
              </div>
            </a>
          </nav>

          <!-- Mobile CTA -->
          <div class="mt-6 p-4 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl border border-blue-200/50 dark:border-blue-800/50">
            <button
              @click="navigateToSection('#contact')"
              class="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 active:scale-95 flex items-center justify-center space-x-2"
            >
              <span>Start a Project</span>
              <span class="transform group-hover:translate-x-1 transition-transform duration-300">🚀</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Progress Bar -->
    <div 
      class="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300"
      :style="{ width: `${scrollProgress}%` }"
    ></div>
  </header>

  <!-- Mobile Menu Backdrop -->
  <div
    v-if="isMobileMenuOpen"
    class="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden animate-fade-in"
    @click="isMobileMenuOpen = false"
  ></div>
</template>

<script setup>
// Import ref and onMounted
import { ref, onMounted, onUnmounted } from 'vue'

// Refs
const headerEl = ref(null)
const isMobileMenuOpen = ref(false)
const isAtTop = ref(true)
const scrollProgress = ref(0)
const activeSection = ref('home')
const hoveredNav = ref(null)
const isDark = ref(false)

// Navigation data
const navigation = [
  { 
    name: 'Home', 
    href: '#home', 
    icon: '🏠',
    description: 'Back to start' 
  },
  { 
    name: 'About', 
    href: '#about', 
    icon: '👤',
    description: 'Get to know me' 
  },
  { 
    name: 'Skills', 
    href: '#skills', 
    icon: '⚡',
    description: 'My expertise' 
  },
  { 
    name: 'Services', 
    href: '#services', 
    icon: '💼',
    description: 'My services' 
  },
  { 
    name: 'Contact', 
    href: '#contact', 
    icon: '📞',
    description: 'Get in touch' 
  }
]

// Enhanced navigation handler
const navigateToSection = (href) => {
  const sectionId = href.slice(1) // Remove the #
  
  // Close mobile menu
  isMobileMenuOpen.value = false
  
  // Check if we're on the home page
  const isHomePage = window.location.pathname === '/' || window.location.pathname === '/index.html' || window.location.pathname === ''
  
  if (!isHomePage && sectionId !== 'home') {
    // Navigate to home page with hash
    window.location.href = `/#${sectionId}`
    return
  }
  
  // Scroll to section on current page
  const element = document.getElementById(sectionId)
  if (element) {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })
    
    // Update active section
    activeSection.value = sectionId
  }
}

// Methods
const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
  isMobileMenuOpen.value = false
  activeSection.value = 'home'
}

// UPDATED: Toggle theme function
const toggleTheme = () => {
  isDark.value = !isDark.value
  if (isDark.value) {
    document.documentElement.classList.add('dark')
    localStorage.setItem('theme', 'dark')
  } else {
    document.documentElement.classList.remove('dark')
    localStorage.setItem('theme', 'light')
  }
}

// Scroll handlers
const handleScroll = () => {
  // Check if at top
  isAtTop.value = window.scrollY < 50

  // Calculate scroll progress
  const winHeight = window.innerHeight
  const docHeight = document.documentElement.scrollHeight
  const scrollTop = window.scrollY
  scrollProgress.value = (scrollTop / (docHeight - winHeight)) * 100

  // Update active section
  updateActiveSection()
}

const updateActiveSection = () => {
  const sections = navigation.map(nav => nav.href.slice(1))
  const scrollPosition = window.scrollY + 100

  for (const section of sections) {
    const element = document.getElementById(section)
    if (element) {
      const offsetTop = element.offsetTop
      const offsetBottom = offsetTop + element.offsetHeight

      if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
        activeSection.value = section
        break
      }
    }
  }
}

// Lifecycle
onMounted(() => {
  // UPDATED: Initialize theme
  const savedTheme = localStorage.getItem('theme')
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  
  if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
    isDark.value = true
    document.documentElement.classList.add('dark')
  } else {
    isDark.value = false
    document.documentElement.classList.remove('dark')
  }

  // Check URL hash on load
  if (window.location.hash) {
    const sectionId = window.location.hash.slice(1)
    const element = document.getElementById(sectionId)
    if (element) {
      setTimeout(() => {
        element.scrollIntoView({ behavior: 'smooth' })
        activeSection.value = sectionId
      }, 100)
    }
  }

  // Add scroll listener
  window.addEventListener('scroll', handleScroll)
  handleScroll() // Initial call

  // Close mobile menu on resize
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024) {
      isMobileMenuOpen.value = false
    }
  })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('resize', () => {})
})
</script>

<style scoped>
/* Custom animations */
.animate-slide-down {
  animation: slideDown 0.3s ease-out;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fadeIn 0.2s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

/* Custom animations for the theme toggle */
@keyframes float {
  0%, 100% {
    transform: translateY(0px) scale(1);
  }
  50% {
    transform: translateY(-3px) scale(1.1);
  }
}

@keyframes twinkle {
  0%, 100% {
    opacity: 0.3;
    transform: scale(0.8);
  }
  50% {
    opacity: 1;
    transform: scale(1.2);
  }
}

@keyframes pulse-slow {
  0%, 100% {
    opacity: 0.3;
  }
  50% {
    opacity: 0.6;
  }
}

.animate-pulse-slow {
  animation: pulse-slow 3s ease-in-out infinite;
}

/* Enhanced shadow */
.shadow-3xl {
  box-shadow: 
    0 25px 50px -12px rgba(0, 0, 0, 0.25),
    0 0 30px rgba(59, 130, 246, 0.1),
    0 0 60px rgba(139, 92, 246, 0.05);
}

/* Smooth transitions for all elements */
header * {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Custom scroll behavior */
html {
  scroll-behavior: smooth;
}

/* Hide scrollbar for mobile menu backdrop */
.backdrop-blur-sm {
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
}
</style>