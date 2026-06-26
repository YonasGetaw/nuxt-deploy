<template>
  <section id="contact" class="py-24 relative overflow-hidden bg-white dark:bg-slate-950 border-b border-slate-200/60 dark:border-slate-800/60">
    <!-- Premium background glowing gradient effects -->
    <div class="absolute inset-0 pointer-events-none">
      <div class="absolute top-1/3 left-1/4 w-96 h-96 bg-yellow-500/5 dark:bg-teal-500/[0.015] rounded-full blur-3xl"></div>
      <div class="absolute bottom-1/3 right-1/4 w-96 h-96 bg-amber-500/5 dark:bg-teal-500/[0.015] rounded-full blur-3xl"></div>
    </div>

    <div class="container mx-auto px-6 relative z-10 max-w-6xl">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <h2 class="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 dark:text-white leading-[1.05] tracking-tight mb-6">
          LET'S CREATE <span class="text-yellow-500 dark:text-teal-400">MAGIC</span>
        </h2>
        <p class="font-body text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Have an idea or a project in mind? Let's collaborate and build something extraordinary.
        </p>
      </div>

      <!-- Main Contact Grid -->
      <div class="grid lg:grid-cols-12 gap-8 items-stretch">
        <!-- Contact Info Column (Left) -->
        <div class="lg:col-span-5 flex flex-col justify-between gap-6">
          <div class="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200/60 dark:border-slate-700/60 shadow-sm flex flex-col justify-between h-full">
            <div>
              <h3 class="font-heading text-2xl font-extrabold text-slate-900 dark:text-white mb-6 uppercase tracking-tight">
                Get In Touch
              </h3>
              
              <!-- Direct Contact Channels -->
              <div class="space-y-4">
                <!-- Email Card -->
                <div 
                  @click="copyEmail"
                  class="group flex items-center gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800/50 hover:border-yellow-500 dark:hover:border-teal-400/50 hover:bg-white dark:hover:bg-slate-900 transition-all duration-300 cursor-pointer"
                >
                  <div class="w-12 h-12 rounded-xl bg-yellow-500/10 text-yellow-600 dark:text-teal-400 flex items-center justify-center font-bold text-xl group-hover:scale-105 transition-transform duration-300">
                    ✉️
                  </div>
                  <div class="flex-1 min-w-0">
                    <p class="font-heading font-bold text-slate-900 dark:text-white text-sm uppercase tracking-wider">Email</p>
                    <p class="font-body text-sm text-slate-600 dark:text-slate-400 truncate">yonasgetaw5444@gmail.com</p>
                  </div>
                  <div class="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-xs font-heading font-bold text-yellow-600 dark:text-teal-400">
                    COPY
                  </div>
                </div>

                <!-- Phone Card -->
                <div 
                  @click="copyPhone"
                  class="group flex items-center gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800/50 hover:border-yellow-500 dark:hover:border-teal-400/50 hover:bg-white dark:hover:bg-slate-900 transition-all duration-300 cursor-pointer"
                >
                  <div class="w-12 h-12 rounded-xl bg-yellow-500/10 text-yellow-600 dark:text-teal-400 flex items-center justify-center font-bold text-xl group-hover:scale-105 transition-transform duration-300">
                    📞
                  </div>
                  <div class="flex-1 min-w-0">
                    <p class="font-heading font-bold text-slate-900 dark:text-white text-sm uppercase tracking-wider">Phone</p>
                    <p class="font-body text-sm text-slate-600 dark:text-slate-400 truncate">0954447749</p>
                  </div>
                  <div class="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-xs font-heading font-bold text-yellow-600 dark:text-teal-400">
                    COPY
                  </div>
                </div>

                <!-- Location Card -->
                <div class="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800/50">
                  <div class="w-12 h-12 rounded-xl bg-yellow-500/10 text-yellow-600 dark:text-teal-400 flex items-center justify-center font-bold text-xl">
                    📍
                  </div>
                  <div>
                    <p class="font-heading font-bold text-slate-900 dark:text-white text-sm uppercase tracking-wider">Location</p>
                    <p class="font-body text-sm text-slate-600 dark:text-slate-400">Addis Abeba, Ethiopia</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Availability Status Badge -->
            <div class="mt-8 p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200/50 dark:border-emerald-800/30 rounded-2xl">
              <div class="flex items-center gap-3">
                <span class="relative flex h-3 w-3">
                  <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span class="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
                <div class="flex-1">
                  <p class="font-heading font-bold text-emerald-800 dark:text-emerald-400 text-xs uppercase tracking-wider">Available for new projects</p>
                  <p class="font-body text-xs text-emerald-600/80 dark:text-emerald-400/60 mt-0.5">Average response time: 2-4 hours</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Social Shortcuts -->
          <div class="grid grid-cols-5 gap-2">
            <a 
              v-for="social in socials" 
              :key="social.name"
              :href="social.url"
              target="_blank"
              class="group bg-white dark:bg-slate-900 rounded-2xl p-2 sm:p-3 border border-slate-200/60 dark:border-slate-800/60 shadow-sm text-center no-underline hover:-translate-y-1 hover:border-yellow-500 dark:hover:border-teal-400/50 transition-all duration-300"
            >
              <div class="w-8 h-8 sm:w-10 sm:h-10 mx-auto mb-1 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <img 
                  :src="social.logo" 
                  :alt="social.name"
                  class="w-4 h-4 sm:w-5 sm:h-5 opacity-80 group-hover:opacity-100 transition-opacity"
                />
              </div>
              <p class="font-heading font-bold text-slate-700 dark:text-slate-300 text-[9px] sm:text-[10px] tracking-wide truncate px-0.5" :title="social.name">{{ social.name }}</p>
            </a>
          </div>
        </div>

        <!-- Contact Form Column (Right) -->
        <div class="lg:col-span-7">
          <div class="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200/60 dark:border-slate-700/60 shadow-sm relative overflow-hidden h-full">
            <h3 class="font-heading text-2xl font-extrabold text-slate-900 dark:text-white mb-2 uppercase tracking-tight">
              Send Message
            </h3>
            <p class="font-body text-sm text-slate-500 dark:text-slate-400 mb-6">Let's discuss details of your project</p>
            
            <form @submit.prevent="sendMessage" class="space-y-5">
              <div class="grid md:grid-cols-2 gap-5">
                <div>
                  <label for="name" class="block font-heading font-bold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Your Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    v-model="form.name"
                    required
                    placeholder="Your name"
                    class="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-400 focus:outline-none focus:border-yellow-500 dark:focus:border-teal-500 transition-colors"
                  />
                </div>
                <div>
                  <label for="email" class="block font-heading font-bold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    v-model="form.email"
                    required
                    placeholder="your@email.com"
                    class="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-400 focus:outline-none focus:border-yellow-500 dark:focus:border-teal-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label class="block font-heading font-bold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">Project Type</label>
                <div class="flex flex-wrap gap-2">
                  <button 
                    v-for="type in projectTypes"
                    :key="type"
                    type="button"
                    @click="form.project = type"
                    :class="[
                      'px-4 py-2.5 rounded-xl text-xs font-heading font-bold uppercase tracking-wider border transition-all duration-300',
                      form.project === type 
                        ? 'bg-yellow-500 dark:bg-teal-500 border-yellow-500 dark:border-teal-500 text-slate-950 shadow-md shadow-yellow-500/20 dark:shadow-teal-500/20' 
                        : 'bg-slate-50 dark:bg-slate-700 border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-500'
                    ]"
                  >
                    {{ type }}
                  </button>
                </div>
              </div>

              <div>
                <label for="message" class="block font-heading font-bold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Project Message</label>
                <textarea 
                  id="message" 
                  v-model="form.message"
                  required
                  rows="4"
                  placeholder="Tell me about your project, goals, and timeline..."
                  class="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-400 focus:outline-none focus:border-yellow-500 dark:focus:border-teal-500 transition-colors resize-none"
                ></textarea>
              </div>

              <button 
                type="submit"
                :disabled="sending"
                class="w-full py-4 bg-gradient-to-r from-yellow-500 to-amber-600 dark:from-teal-500 dark:to-teal-600 disabled:from-slate-400 disabled:to-slate-500 text-slate-950 disabled:text-slate-600 font-heading font-black tracking-widest uppercase rounded-xl shadow-md hover:shadow-lg transition-all duration-300 active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer border-none"
              >
                <span>{{ sending ? 'Sending Message...' : 'Send Message' }}</span>
                <svg v-if="!sending" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </form>

            <!-- Success Overlay Card -->
            <Transition name="fade">
              <div 
                v-if="success"
                class="absolute inset-0 bg-emerald-500 flex flex-col items-center justify-center text-center p-8 z-20"
              >
                <div class="text-6xl mb-4 animate-bounce">🎉</div>
                <h4 class="font-heading text-3xl font-extrabold text-white mb-2 uppercase tracking-tight">Message Sent!</h4>
                <p class="font-body text-emerald-100 text-base max-w-sm">
                  Thank you for reaching out, Yonas. I will get back to you within 24 hours.
                </p>
                <button 
                  @click="success = false" 
                  class="mt-6 px-6 py-2.5 bg-white text-emerald-800 font-heading font-bold text-xs tracking-wider uppercase rounded-xl hover:bg-emerald-50 transition-colors cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            </Transition>

            <!-- Error Overlay Card -->
            <Transition name="fade">
              <div 
                v-if="error"
                class="absolute inset-0 bg-rose-600 flex flex-col items-center justify-center text-center p-8 z-20"
              >
                <div class="text-6xl mb-4">❌</div>
                <h4 class="font-heading text-3xl font-extrabold text-white mb-2 uppercase tracking-tight">Sending Failed</h4>
                <p class="font-body text-rose-100 text-sm max-w-sm">
                  {{ error }}
                </p>
                <button 
                  @click="error = ''" 
                  class="mt-6 px-6 py-2.5 bg-white text-rose-800 font-heading font-bold text-xs tracking-wider uppercase rounded-xl hover:bg-rose-50 transition-colors cursor-pointer"
                >
                  Try Again
                </button>
              </div>
            </Transition>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import emailjs from '@emailjs/browser'

const form = ref({
  name: '',
  email: '',
  project: '',
  message: ''
})
const sending = ref(false)
const success = ref(false)
const error = ref('')

const EMAILJS_CONFIG = {
  SERVICE_ID: 'service_4wrdy6x',
  TEMPLATE_ID: 'template_voc56oj', 
  PUBLIC_KEY: '0Vznh9teSDLLu98Go'
}

const socials = [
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

const projectTypes = ['Web App', 'Mobile', 'Design', 'API', 'Consulting', 'Other']

onMounted(() => {
  emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY)
})

const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText('yonasgetaw5444@gmail.com')
    showNotification('📧 Email copied to clipboard!')
  } catch (err) {
    showNotification('❌ Failed to copy email')
  }
}

const copyPhone = async () => {
  try {
    await navigator.clipboard.writeText('0954447749')
    showNotification('📱 Phone number copied to clipboard!')
  } catch (err) {
    showNotification('❌ Failed to copy phone number')
  }
}

const showNotification = (message) => {
  if (typeof document === 'undefined') return
  const notification = document.createElement('div')
  notification.className = 'fixed top-4 right-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-3 rounded-xl font-heading font-bold shadow-2xl z-50 transition-all duration-300'
  notification.textContent = message
  document.body.appendChild(notification)
  
  setTimeout(() => {
    notification.remove()
  }, 3000)
}

const sendMessage = async () => {
  if (!form.value.name || !form.value.email || !form.value.message) {
    showNotification('❌ Please fill in all required fields')
    return
  }

  sending.value = true
  error.value = ''

  try {
    const templateParams = {
      from_name: form.value.name,
      from_email: form.value.email,
      project_type: form.value.project || 'General Inquiry',
      message: form.value.message,
      to_email: 'yonasgetaw5444@gmail.com',
      reply_to: form.value.email
    }

    await emailjs.send(
      EMAILJS_CONFIG.SERVICE_ID,
      EMAILJS_CONFIG.TEMPLATE_ID,
      templateParams
    )

    form.value = { name: '', email: '', project: '', message: '' }
    success.value = true
    showNotification('✅ Message sent successfully!')
  } catch (err) {
    console.error('Error sending email:', err)
    error.value = 'Failed to send message. Click below to try again.'
  } finally {
    sending.value = false
  }
}

watch(error, (newError) => {
  if (newError) {
    setTimeout(() => {
      error.value = ''
    }, 10000)
  }
})
</script>

<style scoped>
/* Modal and Overlay transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>