<template>
  <div class="pt-20">
    <!-- Hero Section -->
    <section class="py-20 bg-gradient-to-br from-blue-50 to-cyan-100 dark:from-slate-900 dark:to-slate-800">
      <div class="container mx-auto px-6">
        <div class="text-center max-w-3xl mx-auto animate-fade-in">
          <h1 class="text-5xl md:text-6xl font-bold text-slate-800 dark:text-white mb-6">
            Get In <span class="gradient-text">Touch</span>
          </h1>
          <p class="text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
            Ready to start your next project? Let's discuss your ideas and create something amazing together. 
            I'm always excited to hear about new opportunities.
          </p>
        </div>
      </div>
    </section>

    <!-- Contact Section -->
    <section class="py-20 bg-white dark:bg-slate-900">
      <div class="container mx-auto px-6">
        <div class="grid lg:grid-cols-2 gap-12">
          <!-- Contact Form -->
          <div class="animate-slide-up">
            <div class="bg-slate-50 dark:bg-slate-800 rounded-3xl p-8 shadow-lg">
              <h2 class="text-3xl font-bold text-slate-800 dark:text-white mb-2">Send a Message</h2>
              <p class="text-slate-600 dark:text-slate-400 mb-8">
                Fill out the form below and I'll get back to you within 24 hours.
              </p>

              <form @submit.prevent="handleSubmit" class="space-y-6">
                <div class="grid md:grid-cols-2 gap-6">
                  <div>
                    <label for="name" class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Your Name *
                    </label>
                    <input
                      id="name"
                      v-model="form.name"
                      type="text"
                      required
                      class="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                      placeholder="John Doe"
                    >
                  </div>
                  <div>
                    <label for="email" class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      v-model="form.email"
                      type="email"
                      required
                      class="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                      placeholder="john@example.com"
                    >
                  </div>
                </div>

                <div>
                  <label for="subject" class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Subject *
                  </label>
                  <input
                    id="subject"
                    v-model="form.subject"
                    type="text"
                    required
                    class="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    placeholder="Project Inquiry"
                  >
                </div>

                <div>
                  <label for="budget" class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Project Budget
                  </label>
                  <select
                    id="budget"
                    v-model="form.budget"
                    class="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  >
                    <option value="">Select a budget range</option>
                    <option value="$1k - $5k">$1,000 - $5,000</option>
                    <option value="$5k - $10k">$5,000 - $10,000</option>
                    <option value="$10k - $25k">$10,000 - $25,000</option>
                    <option value="$25k+">$25,000+</option>
                  </select>
                </div>

                <div>
                  <label for="message" class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    v-model="form.message"
                    rows="6"
                    required
                    class="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-vertical"
                    placeholder="Tell me about your project, timeline, and any specific requirements..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  :disabled="isSubmitting"
                  class="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 text-white py-4 px-8 rounded-xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg flex items-center justify-center space-x-2 pulse-cta"
                  :class="{
                    'hover:scale-100 hover:shadow-none': isSubmitting
                  }"
                >
                  <span v-if="!isSubmitting" class="flex items-center space-x-2">
                    <span>Send Message</span>
                    <span>🚀</span>
                  </span>
                  <span v-else class="flex items-center space-x-2">
                    <div class="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Sending...</span>
                  </span>
                </button>
              </form>
            </div>
          </div>

          <!-- Contact Information -->
          <div class="space-y-8 animate-slide-up" style="animation-delay: 0.2s;">
            <!-- Intro -->
            <div>
              <h2 class="text-3xl font-bold text-slate-800 dark:text-white mb-4">Let's Talk</h2>
              <p class="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
                Whether you have a project in mind, need technical advice, or just want to say hello, 
                I'd love to hear from you. Let's start a conversation about how we can work together 
                to bring your ideas to life.
              </p>
            </div>

            <!-- Info Cards -->
            <div class="grid gap-6">
              <div 
                v-for="contact in contactInfo" 
                :key="contact.type"
                class="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6 hover-lift group"
              >
                <div class="flex items-center space-x-4">
                  <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <span class="text-xl">{{ contact.icon }}</span>
                  </div>
                  <div>
                    <h3 class="font-semibold text-slate-800 dark:text-white">{{ contact.type }}</h3>
                    <p class="text-slate-600 dark:text-slate-400">{{ contact.value }}</p>
                    <p class="text-sm text-slate-500 dark:text-slate-500 mt-1">{{ contact.description }}</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Social Links -->
            <div class="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6">
              <h3 class="text-lg font-semibold text-slate-800 dark:text-white mb-4">Follow Me</h3>
              <div class="flex space-x-4">
                <a 
                  v-for="social in socialLinks" 
                  :key="social.name"
                  :href="social.url"
                  class="w-12 h-12 bg-white dark:bg-slate-700 rounded-xl flex items-center justify-center hover:bg-blue-100 dark:hover:bg-blue-900/30 hover:scale-110 transition-all duration-300 group shadow-sm"
                  :title="social.name"
                >
                  <span class="text-xl group-hover:scale-110 transition-transform duration-300">{{ social.icon }}</span>
                </a>
              </div>
            </div>

            <!-- Response Time -->
            <div class="bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl p-6 text-white">
              <div class="flex items-center space-x-4">
                <div class="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                  <span class="text-xl">⏱️</span>
                </div>
                <div>
                  <h3 class="font-semibold">Quick Response</h3>
                  <p class="text-blue-100 text-sm">I typically reply within 2-4 hours during business hours</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Map Section -->
    <section class="py-20 bg-slate-50 dark:bg-slate-800">
      <div class="container mx-auto px-6">
        <div class="text-center mb-12 animate-fade-in">
          <h2 class="text-4xl font-bold text-slate-800 dark:text-white mb-4">Located in Ethiopia</h2>
          <p class="text-xl text-slate-600 dark:text-slate-400">
            Serving clients worldwide with remote collaboration
          </p>
        </div>

        <!-- Map Placeholder -->
        <div class="max-w-4xl mx-auto bg-white dark:bg-slate-700 rounded-2xl p-8 shadow-lg">
          <div class="w-full h-96 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl flex items-center justify-center text-white font-semibold text-xl">
            🌍 Interactive Map - Addis Abeba, Ethiopia
          </div>
          
          <!-- Location Info -->
          <div class="grid md:grid-cols-3 gap-6 mt-8 text-center">
            <div>
              <div class="text-2xl font-bold text-slate-800 dark:text-white">🌎</div>
              <h3 class="font-semibold text-slate-800 dark:text-white mt-2">Remote Work</h3>
              <p class="text-slate-600 dark:text-slate-400 text-sm">Working with clients worldwide</p>
            </div>
            <div>
              <div class="text-2xl font-bold text-slate-800 dark:text-white">🕐</div>
              <h3 class="font-semibold text-slate-800 dark:text-white mt-2">EAT Timezone</h3>
              <p class="text-slate-600 dark:text-slate-400 text-sm">9:00 AM - 6:00 PM</p>
            </div>
            <div>
              <div class="text-2xl font-bold text-slate-800 dark:text-white">💬</div>
              <h3 class="font-semibold text-slate-800 dark:text-white mt-2">Multiple Languages</h3>
              <p class="text-slate-600 dark:text-slate-400 text-sm">English & Amharic</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
useSeoMeta({
  title: 'Contact - Yonas Getaw',
  description: 'Get in touch with Yonas Getaw for web development projects, consultations, and collaborations.'
})

const form = ref({
  name: '',
  email: '',
  subject: '',
  budget: '',
  message: ''
})

const isSubmitting = ref(false)

const contactInfo = [
  { 
    type: 'Email', 
    value: 'yonasgetaw5444@gmail.com',
    description: 'Send me an email anytime',
    icon: '📧' 
  },
  { 
    type: 'Phone', 
    value: '0954447749',
    description: 'Mon - Fri, 9am - 6pm EAT',
    icon: '📱' 
  },
  { 
    type: 'Location', 
    value: 'Addis Abeba, Ethiopia',
    description: 'Working remotely worldwide',
    icon: '📍' 
  },
  { 
    type: 'Freelance', 
    value: 'Available',
    description: 'Taking on new projects',
    icon: '✅' 
  }
]

const socialLinks = [
  { name: 'GitHub', url: 'https://github.com/YonasGetaw', icon: '🐙' },
  { name: 'LinkedIn', url: '#', icon: '💼' },
  { name: 'Telegram', url: 'https://t.me/ARSENAL2130', icon: '✈️' },
  { name: 'Twitter', url: 'https://x.com/yonasgetaw5444', icon: '🐦' },
  { name: 'Instagram', url: 'https://www.instagram.com/yonasgetaw5444', icon: '📷' }
]

const handleSubmit = async () => {
  isSubmitting.value = true
  
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 2000))
  
  // Reset form
  form.value = { name: '', email: '', subject: '', budget: '', message: '' }
  isSubmitting.value = false
  
  // Show success message
  alert('Message sent successfully! I\'ll get back to you within 24 hours.')
}
</script>

<style scoped>
.gradient-text {
  background: linear-gradient(135deg, #3b82f6, #06b6d4);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
</style>