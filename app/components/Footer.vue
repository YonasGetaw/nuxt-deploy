<template>
  <footer class="relative py-16 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800/80 overflow-hidden">
    <!-- Grid dot background pattern -->
    <div class="absolute inset-0 pointer-events-none opacity-40 dark:opacity-20 footer-dot-grid"></div>

    <div class="container mx-auto px-6 max-w-6xl relative z-10">
      
      <!-- Top Row: Socials on Left, Navigation on Right -->
      <div class="flex flex-col md:flex-row justify-between items-center gap-6 pb-12 border-b border-slate-200/60 dark:border-slate-800/60">
        <!-- Social Links (Left) -->
        <div class="flex flex-wrap justify-center items-center gap-6 md:gap-8">
          <a 
            v-for="social in socialLinks" 
            :key="social.name"
            :href="social.url"
            target="_blank"
            class="group flex items-center gap-2 no-underline transition-colors"
          >
            <img :src="social.logo" :alt="social.name" class="w-4 h-4 object-contain opacity-70 group-hover:opacity-100 transition-opacity dark:invert" />
            <span class="text-[11px] font-heading font-black tracking-widest text-slate-700 dark:text-slate-300 hover:text-yellow-600 dark:hover:text-teal-400 uppercase transition-colors">{{ social.name }}</span>
          </a>
        </div>

        <!-- Navigation Links (Right) -->
        <div class="flex flex-wrap justify-center items-center gap-6 md:gap-8">
          <a 
            v-for="link in navigation" 
            :key="link.name"
            :href="link.href"
            class="text-[11px] font-heading font-black tracking-widest text-slate-700 dark:text-slate-300 hover:text-yellow-600 dark:hover:text-teal-400 uppercase no-underline transition-colors"
          >
            {{ link.name }}
          </a>
        </div>
      </div>

      <!-- Middle Row: Huge Bold Typography Name -->
      <div class="py-10 md:py-14 text-center md:text-left select-none">
        <h1 class="font-heading text-[3.2rem] sm:text-7xl md:text-8xl lg:text-[8.5rem] font-black text-slate-900 dark:text-white leading-none tracking-tighter uppercase">
          YONAS GETAW
        </h1>
      </div>

      <!-- Bottom Row: Copyright, Built by, Scroll-to-Top -->
      <div class="flex flex-col sm:flex-row justify-between items-center gap-6 pt-8 border-t border-slate-200/60 dark:border-slate-800/60">
        <!-- Copyright -->
        <div class="text-[10px] sm:text-xs font-heading font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest text-center sm:text-left">
          &copy; 2026 Yonas Getaw. All Rights Reserved.
        </div>

        <!-- Built by & Scroll to Top -->
        <div class="flex items-center gap-6">
          <div class="flex items-center gap-3 text-[10px] sm:text-xs font-heading font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
            <span>Built By</span>
            <div class="flex items-center gap-1.5 text-slate-800 dark:text-white font-black">
              <span class="w-2 h-2 rounded-full bg-yellow-500 dark:bg-teal-500"></span>
              Yonas
            </div>
          </div>

          <!-- Scroll to Top Button -->
          <button 
            @click="scrollToTop"
            class="w-10 h-10 rounded-full bg-slate-900 hover:bg-yellow-500 dark:bg-slate-800 dark:hover:bg-teal-500 text-white hover:text-slate-950 dark:hover:text-slate-950 flex items-center justify-center shadow-md hover:scale-110 active:scale-95 transition-all duration-300 border-none cursor-pointer"
            aria-label="Scroll to top"
          >
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 15l7-7 7 7" />
            </svg>
          </button>
        </div>
      </div>

    </div>
  </footer>
</template>

<script setup>
const navigation = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Resume', href: '#resume' },
  { name: 'Contact', href: '#contact' }
]

const socialLinks = [
  { 
    name: 'GitHub', 
    url: 'https://github.com/YonasGetaw', 
    logo: 'https://cdn-icons-png.flaticon.com/512/25/25231.png' 
  },
  { 
    name: 'LinkedIn', 
    url: 'https://linkedin.com', 
    logo: 'https://cdn-icons-png.flaticon.com/512/174/174857.png' 
  },
  { 
    name: 'Telegram', 
    url: 'https://t.me/ARSENAL2130', 
    logo: 'https://cdn-icons-png.flaticon.com/512/2111/2111646.png' 
  },
  { 
    name: 'Twitter', 
    url: 'https://x.com/yonasgetaw5444', 
    logo: 'https://cdn-icons-png.flaticon.com/512/5968/5968958.png' 
  },
  { 
    name: 'Instagram', 
    url: 'https://www.instagram.com/yonasgetaw5444', 
    logo: 'https://cdn-icons-png.flaticon.com/512/174/174855.png' 
  }
]

const scrollToTop = () => {
  if (typeof window !== 'undefined') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}
</script>

<style scoped>
.footer-dot-grid {
  background-image: radial-gradient(circle, #cbd5e1 1.2px, transparent 1.2px);
  background-size: 24px 24px;
}

:deep(.dark) .footer-dot-grid {
  background-image: radial-gradient(circle, #334155 1.2px, transparent 1.2px);
}
</style>