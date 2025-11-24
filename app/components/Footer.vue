<template>
  <footer class="relative bg-gray-300 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
    <!-- Wave Divider -->
    <div class="absolute top-0 left-0 w-full overflow-hidden leading-0 transform translate-y-[-99%]">
      <svg class="relative block w-full h-12" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
        <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" 
              class="fill-white dark:fill-slate-950"></path>
      </svg>
    </div>

    <div class="container mx-auto px-6 pt-20 pb-12">
      <!-- Main Footer Grid -->
      <div class="grid lg:grid-cols-4 md:grid-cols-2 gap-12 mb-16">
        <!-- Brand Column -->
        <div class="lg:col-span-1">
          <!-- Animated Logo -->
          <div class="flex items-center space-x-3 mb-6 group cursor-pointer" @click="scrollToTop">
            <div class="relative">
              <div class="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-500 group-hover:scale-105">
                <span class="text-white font-bold text-lg">YG</span>
              </div>
              <div class="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
            </div>
            <div>
              <h3 class="text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">Yonas Getaw</h3>
              <p class="text-slate-600 dark:text-slate-400 text-sm">Building Digital Excellence</p>
            </div>
          </div>
          
          <p class="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed text-lg">
            Crafting exceptional digital experiences with modern technology and clean design.
          </p>
          
          <!-- Status Badge -->
          <div class="inline-flex items-center space-x-2 px-4 py-2 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-full mb-6">
            <div class="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span class="text-sm font-medium text-green-700 dark:text-green-400">Available for new projects</span>
          </div>
        </div>

        <!-- Navigation -->
        <div>
          <h4 class="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider mb-6">Navigation</h4>
          <div class="grid grid-cols-2 gap-2">
            <a 
              v-for="link in navigation" 
              :key="link.name"
              :href="link.href"
              class="group flex items-center space-x-2 py-2 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300"
            >
              <div class="w-1 h-1 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span class="text-sm font-medium">{{ link.name }}</span>
            </a>
          </div>
        </div>

        <!-- Connect -->
        <div>
          <h4 class="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider mb-6">Connect</h4>
          <div class="space-y-3">
            <a 
              v-for="social in socialLinks" 
              :key="social.name"
              :href="social.url"
              class="group flex items-center space-x-3 p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-300"
              target="_blank"
            >
              <div class="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <img 
                  :src="social.logo" 
                  :alt="social.name"
                  class="w-4 h-4 object-contain"
                  loading="lazy"
                />
              </div>
              <div>
                <p class="text-sm font-medium text-slate-900 dark:text-white">{{ social.name }}</p>
                <p class="text-xs text-slate-500 dark:text-slate-400">Follow me</p>
              </div>
            </a>
          </div>
        </div>

        <!-- Contact -->
        <div>
          <h4 class="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider mb-6">Get In Touch</h4>
          <div class="space-y-4">
            <div class="flex items-center space-x-3 group cursor-pointer" @click="copyToClipboard('hello@yonasgetaw.dev')">
              <div class="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <img 
                  src="https://cdn-icons-png.flaticon.com/512/732/732200.png" 
                  alt="Email"
                  class="w-5 h-5 object-contain"
                />
              </div>
              <div>
                <p class="text-sm font-medium text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">hello@yonasgetaw.dev</p>
                <p class="text-xs text-slate-500 dark:text-slate-400">Click to copy</p>
              </div>
            </div>

            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <img 
                  src="https://cdn-icons-png.flaticon.com/512/684/684809.png" 
                  alt="Location"
                  class="w-5 h-5 object-contain"
                />
              </div>
              <div>
                <p class="text-sm font-medium text-slate-900 dark:text-white">Addis Ababa, Ethiopia</p>
                <p class="text-xs text-slate-500 dark:text-slate-400">Remote Worldwide</p>
              </div>
            </div>

            <!-- Quick Action Buttons -->
            <div class="flex space-x-3 pt-4">
              <button @click="openCalendly" class="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-4 rounded-lg transition-all duration-300 hover:scale-105 active:scale-95">
                Book Call
              </button>
              <button @click="sendEmail" class="flex-1 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 text-sm font-medium py-2 px-4 rounded-lg transition-all duration-300 hover:scale-105 active:scale-95">
                Email Me
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Tech Stack Carousel -->
      <div class="border-t border-slate-200 dark:border-slate-800 pt-12 mb-12">
        <h4 class="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider mb-8 text-center">Technologies I Work With</h4>
        <div class="relative overflow-hidden">
          <div class="flex space-x-12 animate-scroll">
            <div v-for="tech in techStack" :key="tech.name" class="flex items-center space-x-3 flex-shrink-0 group">
              <div class="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <img 
                  :src="tech.logo" 
                  :alt="tech.name"
                  class="w-4 h-4 object-contain"
                  loading="lazy"
                />
              </div>
              <span class="text-sm font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap">{{ tech.name }}</span>
            </div>
            <!-- Duplicate for seamless loop -->
            <div v-for="tech in techStack" :key="`${tech.name}-dup`" class="flex items-center space-x-3 flex-shrink-0 group">
              <div class="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <img 
                  :src="tech.logo" 
                  :alt="tech.name"
                  class="w-4 h-4 object-contain"
                  loading="lazy"
                />
              </div>
              <span class="text-sm font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap">{{ tech.name }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="border-t border-slate-200 dark:border-slate-800 pt-8">
        <div class="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <!-- Copyright -->
          <div class="text-slate-500 dark:text-slate-400 text-sm">
            <p>&copy; 2024 Yonas Getaw. Crafted with <span class="text-red-500">❤️</span> and modern tech.</p>
          </div>

          <!-- Legal Links -->
          <div class="flex items-center space-x-6 text-sm">
            <a 
              v-for="link in legalLinks" 
              :key="link.name"
              :href="link.href"
              class="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors duration-300"
            >
              {{ link.name }}
            </a>
          </div>

          <!-- Back to Top -->
          <button
            @click="scrollToTop"
            class="group flex items-center space-x-2 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300"
          >
            <span class="text-sm">Back to top</span>
            <div class="w-8 h-8 rounded-lg border border-slate-300 dark:border-slate-700 flex items-center justify-center group-hover:border-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-all duration-300">
              <span class="transform rotate-90 text-sm">➜</span>
            </div>
          </button>
        </div>
      </div>
    </div>

    <!-- Floating CTA -->
    <div class="fixed bottom-6 right-6 z-50">
      <div class="relative group">
        <!-- Tooltip -->
        <div class="absolute bottom-full right-0 mb-3 hidden group-hover:block">
          <div class="bg-slate-900 text-white text-sm px-3 py-2 rounded-lg whitespace-nowrap">
            Let's work together!
            <div class="absolute top-full right-4 -mt-1 border-4 border-transparent border-t-slate-900"></div>
          </div>
        </div>
        
        <!-- Main Button -->
        <button
          @click="openCalendly"
          class="w-14 h-14 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 hover:scale-110 group-hover:rotate-12"
        >
          <img 
            src="https://cdn-icons-png.flaticon.com/512/2593/2593662.png" 
            alt="Chat"
            class="w-6 h-6 object-contain"
          />
        </button>
      </div>
    </div>
  </footer>
</template>

<script setup>
// Reactive data
const showCopied = ref(false)

// Footer data
const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Work', href: '/work' },
  { name: 'Services', href: '/services' },
  { name: 'Skills', href: '/skills' },
  { name: 'Contact', href: '/contact' }
]

const socialLinks = [
  { 
    name: 'GitHub', 
    url: 'https://github.com', 
    logo: 'https://cdn-icons-png.flaticon.com/512/25/25231.png' 
  },
  { 
    name: 'LinkedIn', 
    url: 'https://linkedin.com', 
    logo: 'https://cdn-icons-png.flaticon.com/512/174/174857.png' 
  },
  { 
    name: 'Twitter', 
    url: 'https://twitter.com', 
    logo: 'https://cdn-icons-png.flaticon.com/512/124/124021.png' 
  },
  { 
    name: 'Instagram', 
    url: 'https://instagram.com', 
    logo: 'https://cdn-icons-png.flaticon.com/512/174/174855.png' 
  }
]

const techStack = [
  { 
    name: 'Vue.js', 
    logo: 'https://vuejs.org/images/logo.png' 
  },
  { 
    name: 'Laravel', 
    logo: 'https://laravel.com/img/logomark.min.svg' 
  },
  { 
    name: 'React', 
    logo: 'https://react.dev/images/logo.svg' 
  },
  { 
    name: 'TypeScript', 
    logo: 'https://www.typescriptlang.org/icons/icon-512x512.png' 
  },
  { 
    name: 'CSS', 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/6/62/CSS3_logo.svg' 
  },
  { 
    name: 'Node.js', 
    logo: 'https://nodejs.org/static/images/logo.svg' 
  },
  { 
    name: 'Python', 
    logo: 'https://www.python.org/static/community_logos/python-logo.png' 
  },
  { 
    name: 'MongoDB', 
    logo: 'https://webimages.mongodb.com/_com_assets/cms/kuyjf3vea2hg34taa-horizontal_default_slate_blue.svg' 
  },
  { 
    name: 'C++', 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/1/18/ISO_C%2B%2B_Logo.svg' 
  },
  { 
    name: 'Docker', 
    logo: 'https://www.docker.com/wp-content/uploads/2022/03/vertical-logo-monochromatic.png' 
  },
  { 
    name: 'Git', 
    logo: 'https://git-scm.com/images/logo@2x.png' 
  },
  { 
    name: 'GitHub', 
    logo: 'https://github.com/fluidicon.png' 
  }
]

const legalLinks = [
  { name: 'Privacy', href: '/privacy' },
  { name: 'Terms', href: '/terms' },
  { name: 'Cookies', href: '/cookies' }
]

// Methods
const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text)
    showCopied.value = true
    setTimeout(() => {
      showCopied.value = false
    }, 2000)
  } catch (err) {
    console.error('Failed to copy text: ', err)
  }
}

const openCalendly = () => {
  // Replace with your actual Calendly URL
  window.open('https://calendly.com/yonasgetaw', '_blank')
}

const sendEmail = () => {
  window.location.href = 'mailto:hello@yonasgetaw.dev'
}

// Auto-scroll tech stack
onMounted(() => {
  const scrollElement = document.querySelector('.animate-scroll')
  if (scrollElement) {
    let animation
    const startAnimation = () => {
      animation = scrollElement.animate(
        [
          { transform: 'translateX(0)' },
          { transform: 'translateX(-50%)' }
        ],
        {
          duration: 20000,
          iterations: Infinity
        }
      )
    }
    startAnimation()
  }
})
</script>

<style scoped>
/* Custom animations */
.animate-scroll {
  animation: scroll 20s linear infinite;
}

@keyframes scroll {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

/* Smooth transitions */
footer * {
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
</style>