<template>
  <div class="min-h-screen pt-20 relative overflow-hidden">
    <!-- Animated Background -->
    <div class="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-cyan-500/10">
      <!-- Floating Particles -->
      <div class="absolute inset-0">
        <div 
          v-for="i in 15" 
          :key="i"
          class="absolute rounded-full bg-blue-500/20 animate-float"
          :style="{
            width: `${Math.random() * 20 + 10}px`,
            height: `${Math.random() * 20 + 10}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${Math.random() * 10 + 10}s`
          }"
        ></div>
      </div>
      
      <!-- Animated Grid -->
      <div class="absolute inset-0 opacity-10">
        <div class="absolute inset-0" style="
          background-image: 
            linear-gradient(rgba(59, 130, 246, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.3) 1px, transparent 1px);
          background-size: 50px 50px;
          animation: gridMove 20s linear infinite;
        "></div>
      </div>
    </div>

    <div class="relative z-10">
      <!-- Hero Section -->
      <section class="py-20 text-center">
        <div class="container mx-auto px-6">
          <!-- Animated Title -->
          <div class="relative inline-block mb-8">
            <div class="absolute -inset-4 bg-blue-500/20 rounded-2xl blur-xl animate-pulse"></div>
            <h1 class="relative text-7xl md:text-8xl font-black text-slate-900 dark:text-white">
              LET'S
              <span class="block text-5xl md:text-6xl bg-gradient-to-r from-pink-600 via-pink-600 to-amber-600 bg-clip-text text-transparent animate-gradient">
                CREATE MAGIC
              </span>
            </h1>
          </div>
          
          <p class="text-2xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-12">
            Your vision + my expertise = 
            <span class="font-bold text-blue-600 dark:text-blue-400">something extraordinary</span>
          </p>

          <!-- Animated CTA -->
          <button 
            @click="scrollToForm"
            class="group relative overflow-hidden bg-gradient-to-r from-pink-600 to-amber-600 text-white px-12 py-6 rounded-2xl font-bold text-xl hover:scale-105 transition-transform duration-500 shadow-2xl hover:shadow-blue-500/25"
          >
            <div class="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            <span class="relative flex items-center space-x-3">
              <span>START YOUR PROJECT</span>
              <span class="transform group-hover:rotate-90 transition-transform duration-500">⚡</span>
            </span>
          </button>
        </div>
      </section>

      <!-- Contact Section -->
      <section class="py-20">
        <div class="container mx-auto px-6">
          <div class="grid lg:grid-cols-2 gap-12 items-start">
            <!-- Interactive Contact Cards -->
            <div class="space-y-6">
              <!-- Main Contact Card -->
              <div class="group relative">
                <div class="absolute -inset-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                <div class="relative bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-3xl p-8 border border-white/20 dark:border-slate-700/50 shadow-2xl">
                  <h2 class="text-4xl font-black text-slate-900 dark:text-white mb-6">
                    GET IN <span class="text-pink-600 dark:text-pink-600">TOUCH</span>
                  </h2>
                  
                  <div class="space-y-6">
                    <!-- Email -->
                    <div 
                      @click="copyEmail"
                      class="group/item flex items-center space-x-4 p-4 rounded-2xl bg-white/50 dark:bg-slate-700/50 backdrop-blur-sm border border-white/30 dark:border-slate-600/50 hover:scale-105 transition-all duration-300 cursor-pointer"
                    >
                      <div class="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg group-hover/item:scale-110 transition-transform duration-300">
                        <img 
                          src="https://cdn-icons-png.flaticon.com/512/732/732200.png" 
                          alt="Email"
                          class="w-6 h-6"
                        />
                      </div>
                      <div class="flex-1">
                        <p class="font-bold text-slate-900 dark:text-white text-lg">Email</p>
                        <p class="text-slate-600 dark:text-slate-400">yonasgetaw5444@gmail.com</p>
                      </div>
                      <div class="opacity-0 group-hover/item:opacity-100 transition-opacity duration-300">
                        <span class="text-blue-600 dark:text-blue-400 font-bold">COPY</span>
                      </div>
                    </div>

                    <!-- Phone -->
                    <div 
                      @click="copyPhone"
                      class="group/item flex items-center space-x-4 p-4 rounded-2xl bg-white/50 dark:bg-slate-700/50 backdrop-blur-sm border border-white/30 dark:border-slate-600/50 hover:scale-105 transition-all duration-300 cursor-pointer"
                    >
                      <div class="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg group-hover/item:scale-110 transition-transform duration-300">
                        <img 
                          src="https://cdn-icons-png.flaticon.com/512/126/126341.png" 
                          alt="Phone"
                          class="w-6 h-6"
                        />
                      </div>
                      <div class="flex-1">
                        <p class="font-bold text-slate-900 dark:text-white text-lg">Phone</p>
                        <p class="text-slate-600 dark:text-slate-400">0954447749</p>
                      </div>
                      <div class="opacity-0 group-hover/item:opacity-100 transition-opacity duration-300">
                        <span class="text-green-600 dark:text-green-400 font-bold">COPY</span>
                      </div>
                    </div>

                    <!-- Location -->
                    <div class="flex items-center space-x-4 p-4 rounded-2xl bg-white/50 dark:bg-slate-700/50 backdrop-blur-sm border border-white/30 dark:border-slate-600/50">
                      <div class="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
                        <img 
                          src="https://cdn-icons-png.flaticon.com/512/684/684809.png" 
                          alt="Location"
                          class="w-6 h-6"
                        />
                      </div>
                      <div>
                        <p class="font-bold text-slate-900 dark:text-white text-lg">Location</p>
                        <p class="text-slate-600 dark:text-slate-400">Addis Abeba, Ethiopia</p>
                      </div>
                    </div>
                  </div>

                  <!-- Status -->
                  <div class="mt-6 p-4 bg-gradient-to-r from-amber-500 to-amber-500 rounded-2xl text-white">
                    <div class="flex items-center justify-between">
                      <div class="flex items-center space-x-3">
                        <div class="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                        <span class="font-bold">AVAILABLE FOR NEW PROJECTS</span>
                      </div>
                      <span class="text-green-100">Response: 2-4 hours</span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Social Links -->
              <div class="grid grid-cols-4 gap-4">
                <a 
                  v-for="social in socials" 
                  :key="social.name"
                  :href="social.url"
                  target="_blank"
                  class="group relative p-4 rounded-2xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border border-white/20 dark:border-slate-700/50 hover:scale-110 transition-all duration-300 shadow-lg text-center"
                >
                  <div class="w-12 h-12 mx-auto mb-2 rounded-xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center group-hover:scale-125 transition-transform duration-300">
                    <img 
                      :src="social.logo" 
                      :alt="social.name"
                      class="w-6 h-6"
                    />
                  </div>
                  <div class="text-sm font-bold text-slate-700 dark:text-slate-300">{{ social.name }}</div>
                </a>
              </div>
            </div>

            <!-- Ultimate Contact Form -->
            <div 
              ref="formSection"
              class="group relative"
            >
              <div class="absolute -inset-4 bg-gradient-to-r from-pink-500 to-amber-500 rounded-3xl blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
              <div class="relative bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-3xl p-8 border border-white/20 dark:border-slate-700/50 shadow-2xl">
                <h2 class="text-4xl font-black text-slate-900 dark:text-white mb-2">
                  SEND <span class="text-pink-600 dark:text-pink-400">MESSAGE</span>
                </h2>
                <p class="text-slate-600 dark:text-slate-400 mb-8">I'll get back to you within 24 hours</p>

                <form @submit.prevent="sendMessage" class="space-y-6">
                  <!-- Name & Email -->
                  <div class="grid md:grid-cols-2 gap-4">
                    <div class="group/input">
                      <input 
                        v-model="form.name" 
                        type="text" 
                        placeholder="Your Name" 
                        required
                        class="w-full px-4 py-4 rounded-2xl border-2 border-slate-300 dark:border-slate-600 bg-white/50 dark:bg-slate-700/50 backdrop-blur-sm focus:border-blue-500 focus:scale-105 transition-all duration-300 outline-none"
                      >
                    </div>
                    <div class="group/input">
                      <input 
                        v-model="form.email" 
                        type="email" 
                        placeholder="Your Email" 
                        required
                        class="w-full px-4 py-4 rounded-2xl border-2 border-slate-300 dark:border-slate-600 bg-white/50 dark:bg-slate-700/50 backdrop-blur-sm focus:border-blue-500 focus:scale-105 transition-all duration-300 outline-none"
                      >
                    </div>
                  </div>

                  <!-- Project Type -->
                  <div>
                    <div class="grid grid-cols-2 md:grid-cols-3 gap-3">
                      <button
                        v-for="type in projectTypes"
                        :key="type"
                        type="button"
                        @click="form.project = type"
                        class="p-4 rounded-2xl border-2 font-bold transition-all duration-300 hover:scale-105"
                        :class="form.project === type 
                          ? 'border-blue-500 bg-blue-500 text-white shadow-lg' 
                          : 'border-slate-300 dark:border-slate-600 bg-white/50 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 hover:border-blue-400'"
                      >
                        {{ type }}
                      </button>
                    </div>
                  </div>

                  <!-- Message -->
                  <div class="group/input">
                    <textarea 
                      v-model="form.message" 
                      rows="5" 
                      placeholder="Tell me about your amazing project..." 
                      required
                      class="w-full px-4 py-4 rounded-2xl border-2 border-slate-300 dark:border-slate-600 bg-white/50 dark:bg-slate-700/50 backdrop-blur-sm focus:border-blue-500 focus:scale-105 transition-all duration-300 outline-none resize-none"
                    ></textarea>
                  </div>

                  <!-- Submit Button -->
                  <button 
                    type="submit" 
                    :disabled="sending"
                    class="w-full group/btn relative overflow-hidden bg-gradient-to-r from-pink-600 to-amber-600 hover:from-amber-700 hover:to-pink-700 disabled:from-slate-400 disabled:to-slate-500 text-white py-5 rounded-2xl font-bold text-lg transition-all duration-500 hover:scale-105 hover:shadow-2xl disabled:hover:scale-100 shadow-lg"
                  >
                    <div class="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000"></div>
                    <span class="relative flex items-center justify-center space-x-3">
                      <span v-if="!sending" class="flex items-center space-x-3">
                        <span>SEND MESSAGE</span>
                        <span class="transform group-hover/btn:rotate-90 transition-transform duration-500">🚀</span>
                      </span>
                      <span v-else class="flex items-center space-x-3">
                        <div class="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>SENDING...</span>
                      </span>
                    </span>
                  </button>
                </form>

                <!-- Success Animation -->
                <div 
                  v-if="success"
                  class="absolute inset-0 bg-gradient-to-br from-green-500 to-emerald-500 rounded-3xl flex items-center justify-center animate-scale-up"
                >
                  <div class="text-center text-white">
                    <div class="text-6xl mb-4 animate-bounce">🎉</div>
                    <h3 class="text-3xl font-black mb-2">MESSAGE SENT!</h3>
                    <p class="text-green-100">I'll get back to you within 24 hours</p>
                  </div>
                </div>

                <!-- Error Message -->
                <div 
                  v-if="error"
                  class="absolute inset-0 bg-gradient-to-br from-red-500 to-pink-500 rounded-3xl flex items-center justify-center animate-scale-up"
                >
                  <div class="text-center text-white">
                    <div class="text-6xl mb-4">❌</div>
                    <h3 class="text-3xl font-black mb-2">SENDING FAILED</h3>
                    <p class="text-red-100">{{ error }}</p>
                    <button 
                      @click="error = ''"
                      class="mt-4 px-6 py-2 bg-white/20 rounded-xl hover:bg-white/30 transition-all duration-300"
                    >
                      Try Again
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Floating Action Button -->
      <div class="fixed bottom-8 right-8 z-50">
        <button 
          @click="scrollToTop"
          class="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-2xl hover:scale-110 transition-all duration-300 animate-bounce"
        >
          <span class="text-white text-2xl transform rotate-90">➜</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
// Import EmailJS SDK
import emailjs from '@emailjs/browser';

// Ultimate reactive data
const form = ref({
  name: '',
  email: '',
  project: '',
  message: ''
})
const sending = ref(false)
const success = ref(false)
const error = ref('')
const formSection = ref(null)

// EmailJS Configuration - YOUR ACTUAL CREDENTIALS
const EMAILJS_CONFIG = {
  SERVICE_ID: 'service_4wrdy6x',
  TEMPLATE_ID: 'template_voc56oj', 
  PUBLIC_KEY: '0Vznh9teSDLLu98Go'
}

// Social links with REAL logos
const socials = [
  { 
    name: 'GitHub', 
    url: 'https://github.com', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' 
  },
  { 
    name: 'LinkedIn', 
    url: 'https://linkedin.com', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg' 
  },
  { 
    name: 'Twitter', 
    url: 'https://twitter.com', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/twitter/twitter-original.svg' 
  },
  { 
    name: 'Instagram', 
    url: 'https://instagram.com', 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png' 
  }
]

// Project types
const projectTypes = ['Web App', 'Mobile', 'Design', 'API', 'Consulting', 'Other']

// Initialize EmailJS
onMounted(() => {
  emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
})

// Ultimate methods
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
  const notification = document.createElement('div')
  notification.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-2xl font-bold shadow-2xl animate-scale-up z-50'
  notification.textContent = message
  document.body.appendChild(notification)
  
  setTimeout(() => {
    notification.remove()
  }, 3000)
}

const scrollToForm = () => {
  formSection.value?.scrollIntoView({ behavior: 'smooth' })
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const sendMessage = async () => {
  // Validate form
  if (!form.value.name || !form.value.email || !form.value.message) {
    showNotification('❌ Please fill in all required fields')
    return
  }

  sending.value = true
  error.value = ''

  try {
    // Send email using EmailJS
    const templateParams = {
      from_name: form.value.name,
      from_email: form.value.email,
      project_type: form.value.project || 'General Inquiry',
      message: form.value.message,
      to_email: 'yonasgetaw5444@gmail.com',
      reply_to: form.value.email
    };

    console.log('Sending email with params:', templateParams);

    // Send email
    const result = await emailjs.send(
      EMAILJS_CONFIG.SERVICE_ID,
      EMAILJS_CONFIG.TEMPLATE_ID,
      templateParams
    );

    console.log('Email sent successfully:', result);

    // Reset form
    form.value = { name: '', email: '', project: '', message: '' };
    success.value = true;
    
    showNotification('✅ Message sent successfully!');

    // Hide success after 5 seconds
    setTimeout(() => {
      success.value = false;
    }, 5000);
    
  } catch (error) {
    console.error('Error sending email:', error);
    
    // Show specific error message
    if (error.text?.includes('Invalid template')) {
      error.value = 'Email template configuration error. Please contact me directly.';
    } else if (error.text?.includes('Service not found')) {
      error.value = 'Email service not configured. Please contact me directly.';
    } else {
      error.value = 'Failed to send message. Please try again or email me directly.';
    }
    
    // Fallback: Open email client after 3 seconds
    setTimeout(() => {
      const subject = `New Project Inquiry: ${form.value.project || 'General'}`;
      const body = `
Name: ${form.value.name}
Email: ${form.value.email}
Project Type: ${form.value.project}

Message:
${form.value.message}

This message was sent from your portfolio website.
      `.trim();

      const mailtoLink = `mailto:yonasgetaw5444@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.open(mailtoLink, '_blank');
    }, 3000);
    
  } finally {
    sending.value = false;
  }
}

// Auto-hide error after 10 seconds
watch(error, (newError) => {
  if (newError) {
    setTimeout(() => {
      error.value = '';
    }, 10000);
  }
});
</script>

<style scoped>
/* Ultimate Animations */
@keyframes float {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
  }
  50% {
    transform: translateY(-20px) rotate(5deg);
  }
}

@keyframes gridMove {
  0% {
    transform: translate(0, 0);
  }
  100% {
    transform: translate(50px, 50px);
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

.animate-float {
  animation: float 6s ease-in-out infinite;
}

.animate-gradient {
  background-size: 200% 200%;
  animation: gradient 3s ease infinite;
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

/* Ultimate smooth transitions */
* {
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
  background: linear-gradient(to bottom, #3b82f6, #8b5cf6);
  border-radius: 4px;
}

.dark ::-webkit-scrollbar-track {
  background: #1e293b;
}
</style>