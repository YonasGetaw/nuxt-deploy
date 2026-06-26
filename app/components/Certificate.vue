<template>
  <section id="certificate" class="py-24 relative overflow-hidden bg-slate-50 dark:bg-slate-900 border-b border-slate-200/60 dark:border-slate-800/60">
    <!-- Subtle background glows -->
    <div class="absolute inset-0 pointer-events-none">
      <div class="absolute top-1/4 right-0 w-80 h-80 bg-amber-500/5 dark:bg-teal-500/[0.015] rounded-full blur-3xl"></div>
      <div class="absolute bottom-1/4 left-0 w-80 h-80 bg-yellow-500/5 dark:bg-teal-500/[0.015] rounded-full blur-3xl"></div>
    </div>

    <div class="container mx-auto px-6 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <h2 class="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 dark:text-white leading-[1.05] tracking-tight mb-6">
          MY <span class="text-yellow-500 dark:text-teal-400">Certificates</span>
        </h2>
        <p class="font-body text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
          Professional certifications and achievements
        </p>
      </div>

      <!-- Certificates Grid -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
        <div 
          v-for="(cert, index) in certificates" 
          :key="index"
          class="certificate-card group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden cursor-pointer flex flex-col h-full"
        >
          <!-- Certificate Image Header -->
          <div class="relative overflow-hidden bg-slate-50 dark:bg-slate-800" @click="openModal(cert.image)">
            <div class="p-4 pb-0">
              <div class="rounded-xl overflow-hidden border border-slate-200/80 dark:border-slate-700/60 shadow-sm relative aspect-video">
                <!-- Show certificate image directly -->
                <img 
                  :src="cert.image" 
                  :alt="cert.name"
                  class="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  loading="lazy"
                />

                <!-- Year badge -->
                <div class="absolute top-3 left-3 px-2.5 py-1 bg-slate-900/60 backdrop-blur-sm rounded-lg text-xs font-bold text-white border border-white/10 font-heading z-20">
                  {{ cert.year }}
                </div>
              </div>
            </div>
          </div>

          <!-- Certificate Info -->
          <div class="p-5 pt-4 flex-1 flex flex-col justify-between">
            <div>
              <h3 class="font-heading text-xl font-extrabold text-slate-900 dark:text-white uppercase tracking-tight leading-tight mb-2 group-hover:text-yellow-600 dark:group-hover:text-teal-400 transition-colors duration-300">
                {{ cert.name }}
              </h3>
              <p class="font-heading text-sm text-yellow-600 dark:text-teal-400 font-bold mb-3 tracking-wide">
                {{ cert.issuer }}
              </p>
              <p class="font-body text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {{ cert.description }}
              </p>
            </div>

            <!-- View Certificate Button -->
            <div class="pt-4 border-t border-slate-100 dark:border-slate-800/50 mt-4">
              <button 
                @click="openModal(cert.image)"
                class="inline-flex items-center gap-1.5 text-sm font-heading font-bold text-slate-900 dark:text-white hover:text-yellow-600 dark:hover:text-teal-400 transition-colors bg-transparent border-none p-0 cursor-pointer group/btn"
              >
                <span>View Certificate</span>
                <svg class="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Lightbox Modal -->
    <Transition name="fade">
      <div 
        v-if="activeImage" 
        class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 cursor-zoom-out"
        @click="closeModal"
      >
        <div class="relative max-w-4xl w-full max-h-[90vh] flex items-center justify-center" @click.stop>
          <img 
            :src="activeImage" 
            class="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl border border-white/10"
          />
          <button 
            class="absolute -top-12 right-0 p-2 text-white/80 hover:text-white hover:scale-110 transition-all font-heading font-bold text-sm flex items-center gap-1 bg-transparent border-none cursor-pointer"
            @click="closeModal"
          >
            <span>Close</span>
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </Transition>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const certificates = [
  {
    name: 'Winner – Hackathon',
    issuer: 'Debre Birhan University',
    year: '2024',
    icon: '🏆',
    image: '/images/certificates/hackathon-winner.png',
    description: 'Awarded by Debre Birhan University for excellence in a university-level hackathon, demonstrating high-level skills in software development, rapid problem-solving, and cross-functional teamwork.'
  },
  {
    name: 'Phenix Opia Software Company Internship',
    issuer: 'Phenix Opia Software Company',
    year: '2025',
    icon: '💼',
    image: '/images/certificates/internship.png',
    description: 'Completed a full-stack internship developing an Event Management System using the PERN (PostgreSQL, Express, React, Node.js) stack, enabling efficient planning, registration, ticketing, and analytics.'
  }
]

const activeImage = ref(null)

const openModal = (imgUrl) => {
  activeImage.value = imgUrl
  // Disable body scroll when modal is open
  if (typeof document !== 'undefined') {
    document.body.style.overflow = 'hidden'
  }
}

const closeModal = () => {
  activeImage.value = null
  // Enable body scroll when modal is closed
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
}
</script>

<style scoped>
.certificate-card {
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06), 0 1px 2px rgba(0, 0, 0, 0.04);
  border: 1px solid rgba(0, 0, 0, 0.05);
  transition: transform 0.4s cubic-bezier(0.23, 1, 0.32, 1),
              box-shadow 0.4s cubic-bezier(0.23, 1, 0.32, 1);
}

.certificate-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08),
              0 8px 16px rgba(0, 0, 0, 0.06);
}

:deep(.dark) .certificate-card {
  border-color: rgba(255, 255, 255, 0.06);
}

/* Modal Fade Animation */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
