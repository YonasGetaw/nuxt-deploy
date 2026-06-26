<template>
  <header 
    ref="headerEl"
    class="fixed z-50 transition-all duration-500 left-4 right-4 lg:left-1/2 lg:-translate-x-1/2 lg:w-full lg:max-w-6xl rounded-full"
    :class="{
      'top-4 bg-white/95 dark:bg-slate-800/95 backdrop-blur-xl shadow-2xl py-3 px-2 border border-slate-200 dark:border-slate-700': !isAtTop,
      'top-6 bg-white dark:bg-slate-800 py-4 px-4 shadow-xl border border-slate-100 dark:border-slate-700': isAtTop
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
              <div class="w-10 h-10 border-2 border-amber-500/50 dark:border-teal-500/50 rounded-full flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-500 overflow-hidden bg-slate-50 dark:bg-slate-800">
                <img src="/fav.png" alt="Logo" class="w-full h-full object-cover" />
              </div>
            </div>
            
            <!-- Logo Text -->
            <div class="hidden sm:block">
              <h1 class="text-lg font-black text-slate-900 dark:text-white tracking-wider uppercase group-hover:text-amber-500 dark:group-hover:text-teal-400 transition-colors duration-300">
                YONAS GETAW
              </h1>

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
            class="text-[11px] font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer px-4 py-2 rounded-full"
            :class="{
              'bg-amber-100 dark:bg-teal-500/20 text-amber-600 dark:text-teal-400': activeSection === nav.href.slice(1),
              'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white': activeSection !== nav.href.slice(1)
            }"
          >
            {{ nav.name }}
          </a>
        </nav>

        <!-- Right Side Actions -->
        <div class="flex items-center space-x-4 pr-2">
          <!-- Simple Theme Toggle -->
          <button
            @click="toggleTheme"
            class="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-all duration-200"
            aria-label="Toggle dark mode"
          >
            <svg v-if="!isDark" class="w-4 h-4 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
            </svg>
            <svg v-else class="w-4 h-4 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          </button>

          <!-- Professional CTA Button -->
          <button
            @click="navigateToSection('#contact')"
            class="hidden md:block px-6 py-2.5 bg-gradient-to-r from-amber-500 to-yellow-500 dark:from-teal-500 dark:to-teal-600 hover:from-amber-400 hover:to-yellow-400 dark:hover:from-teal-400 dark:hover:to-teal-500 text-slate-900 dark:text-slate-950 font-black text-[11px] tracking-widest uppercase rounded-full transition-colors duration-200 shadow-sm"
          >
            Hire Me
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
                'group-hover:bg-amber-500 dark:group-hover:bg-teal-500': !isMobileMenuOpen
              }"
            ></div>
            <div 
              class="w-6 h-0.5 bg-slate-700 dark:bg-slate-300 rounded-full transition-all duration-300"
              :class="{
                'opacity-0': isMobileMenuOpen,
                'group-hover:bg-amber-500 dark:group-hover:bg-teal-500': !isMobileMenuOpen
              }"
            ></div>
            <div 
              class="w-6 h-0.5 bg-slate-700 dark:bg-slate-300 rounded-full transition-all duration-300"
              :class="{
                '-rotate-45 -translate-y-2': isMobileMenuOpen,
                'group-hover:bg-amber-500 dark:group-hover:bg-teal-500': !isMobileMenuOpen
              }"
            ></div>
          </button>
        </div>
      </div>

      <!-- Mobile Menu -->
      <div
        v-if="isMobileMenuOpen"
        class="lg:hidden absolute top-full left-0 right-0 bg-white/95 dark:bg-slate-800/95 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-700/50 mt-4 rounded-b-3xl shadow-2xl animate-slide-down"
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
                'bg-amber-50 dark:bg-teal-950/20 text-amber-600 dark:text-teal-400': activeSection === nav.href.slice(1),
                'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50': activeSection !== nav.href.slice(1)
              }"
            >
              <!-- Animated Icon -->
              <div 
                class="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                :class="{
                  'bg-amber-500 dark:bg-teal-500 text-white': activeSection === nav.href.slice(1),
                  'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 group-hover:bg-amber-100 dark:group-hover:bg-teal-950/30': activeSection !== nav.href.slice(1)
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
              class="w-full bg-gradient-to-r from-yellow-500 to-purple-600 dark:from-teal-500 dark:to-teal-600 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 active:scale-95 flex items-center justify-center space-x-2"
            >
              <span>Start a Project</span>
              <span class="transform group-hover:translate-x-1 transition-transform duration-300">🚀</span>
            </button>
          </div>
        </div>
      </div>
    </div>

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
    name: 'Resume', 
    href: '#resume', 
    icon: '📄',
    description: 'My experience' 
  },
  { 
    name: 'Skills', 
    href: '#skills', 
    icon: '⚡',
    description: 'My expertise' 
  },
  { 
    name: 'Projects', 
    href: '#projects', 
    icon: '🚀',
    description: 'My portfolio work' 
  },
  { 
    name: 'Certificate', 
    href: '#certificate', 
    icon: '🏆',
    description: 'My certifications' 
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