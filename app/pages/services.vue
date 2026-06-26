<template>
  <div class="pt-20">
    <!-- Hero Section -->
    <section class="py-20 bg-gradient-to-br from-amber-50 to-yellow-100 dark:from-slate-950 dark:to-slate-900">
      <div class="container mx-auto px-6">
        <div class="text-center max-w-3xl mx-auto animate-fade-in">
          <h1 class="text-5xl md:text-6xl font-bold text-slate-800 dark:text-white mb-6">
            My <span class="gradient-text">Services</span>
          </h1>
          <p class="text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
            Comprehensive web development services to bring your digital ideas to life. 
            From concept to deployment, I've got you covered.
          </p>
        </div>
      </div>
    </section>

    <!-- Services Grid -->
    <section class="py-20 bg-white dark:bg-slate-950">
      <div class="container mx-auto px-6">
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div 
            v-for="(service, index) in services" 
            :key="service.title"
            class="group relative overflow-hidden rounded-3xl p-8 glass-effect hover-lift animate-scale-up"
            :style="`animation-delay: ${index * 0.1}s`"
          >
            <!-- Background Gradient -->
            <div class="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-yellow-500/5 dark:from-teal-500/5 dark:to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <!-- Icon -->
            <div class="relative z-10 w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
              <span class="text-3xl">{{ service.icon }}</span>
            </div>

            <!-- Content -->
            <div class="relative z-10">
              <h3 class="text-2xl font-bold text-slate-800 dark:text-white mb-4">
                {{ service.title }}
              </h3>
              <p class="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                {{ service.description }}
              </p>

              <!-- Features -->
              <ul class="space-y-3 mb-6">
                <li 
                  v-for="feature in service.features" 
                  :key="feature"
                  class="flex items-center text-slate-700 dark:text-slate-300 text-sm"
                >
                  <span class="w-2 h-2 bg-blue-500 rounded-full mr-3 flex-shrink-0"></span>
                  {{ feature }}
                </li>
              </ul>

              <!-- Price & CTA -->
              <div class="flex items-center justify-between">
                <div>
                  <span class="text-2xl font-bold text-slate-800 dark:text-white">{{ service.price }}</span>
                  <span class="text-slate-500 dark:text-slate-400 text-sm ml-1">{{ service.priceNote }}</span>
                </div>
                <button class="bg-amber-500 hover:bg-amber-600 dark:bg-teal-500 dark:hover:bg-teal-600 text-slate-900 dark:text-slate-950 px-6 py-2 rounded-xl font-semibold transition-all duration-300 hover:scale-105 group-hover:shadow-lg">
                  Get Started
                </button>
              </div>
            </div>

            <!-- Popular Badge -->
            <div 
              v-if="service.popular" 
              class="absolute top-6 right-6 bg-gradient-to-r from-yellow-400 to-orange-500 dark:from-teal-400 dark:to-teal-500 text-white dark:text-slate-950 text-xs font-bold px-3 py-1 rounded-full"
            >
              POPULAR
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Process Section -->
    <section class="py-20 bg-slate-50 dark:bg-slate-900">
      <div class="container mx-auto px-6">
        <div class="text-center mb-16 animate-fade-in">
          <h2 class="text-4xl font-bold text-slate-800 dark:text-white mb-4">My Process</h2>
          <p class="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            A structured approach to ensure your project's success from start to finish
          </p>
        </div>

        <div class="max-w-4xl mx-auto">
          <div class="relative">
            <!-- Timeline line -->
            <div class="absolute left-8 top-0 bottom-0 w-0.5 bg-slate-300 dark:bg-slate-600 transform -translate-x-1/2"></div>
            
            <!-- Process Steps -->
            <div 
              v-for="(step, index) in process" 
              :key="step.title"
              class="relative flex items-start mb-12 last:mb-0 animate-slide-up"
              :style="`animation-delay: ${index * 0.1}s`"
            >
              <!-- Step Number -->
              <div class="w-16 h-16 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center border-4 border-slate-50 dark:border-slate-900 shadow-lg z-10 flex-shrink-0">
                <span class="text-xl font-bold text-amber-600 dark:text-teal-400">{{ index + 1 }}</span>
              </div>

              <!-- Content -->
              <div class="ml-8 flex-1">
                <h3 class="text-2xl font-bold text-slate-800 dark:text-white mb-3">{{ step.title }}</h3>
                <p class="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">{{ step.description }}</p>
                
                <!-- Step Details -->
                <div class="grid sm:grid-cols-2 gap-4">
                  <div 
                    v-for="detail in step.details" 
                    :key="detail"
                    class="flex items-center text-slate-700 dark:text-slate-300"
                  >
                    <span class="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3 flex-shrink-0"></span>
                    {{ detail }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="py-20 bg-white dark:bg-slate-950">
      <div class="container mx-auto px-6">
        <div class="text-center mb-16 animate-fade-in">
          <h2 class="text-4xl font-bold text-slate-800 dark:text-white mb-4">Frequently Asked Questions</h2>
          <p class="text-xl text-slate-600 dark:text-slate-400">
            Common questions about my services and process
          </p>
        </div>

        <div class="max-w-3xl mx-auto space-y-6">
          <div 
            v-for="(faq, index) in faqs" 
            :key="faq.question"
            class="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6 hover-lift animate-fade-in"
            :style="`animation-delay: ${index * 0.1}s`"
          >
            <h3 class="text-lg font-semibold text-slate-800 dark:text-white mb-3">{{ faq.question }}</h3>
            <p class="text-slate-600 dark:text-slate-400 leading-relaxed">{{ faq.answer }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 bg-gradient-to-r from-amber-500 to-yellow-500 dark:from-teal-500 dark:to-teal-650 text-slate-900 dark:text-slate-950">
      <div class="container mx-auto px-6 text-center">
        <div class="max-w-3xl mx-auto animate-fade-in">
          <h2 class="text-4xl font-bold mb-6">Ready to Start Your Project?</h2>
          <p class="text-xl mb-8 opacity-90">
            Let's discuss your ideas and create something amazing together. 
            Get in touch for a free consultation.
          </p>
          <div class="flex flex-wrap justify-center gap-4">
            <a href="/contact" class="bg-slate-900 text-white px-8 py-4 rounded-xl font-semibold hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-xl">
              Start a Project
            </a>
            <a href="#contact" class="border-2 border-slate-900 text-slate-900 px-8 py-4 rounded-xl font-semibold hover:bg-slate-900 hover:text-white transition-all duration-300">
              Schedule a Call
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
useSeoMeta({
  title: 'Services - Yonas Getaw',
  description: 'Professional web development services including custom web applications, mobile apps, and UI/UX design.'
})

const services = [
  {
    icon: '💻',
    title: 'Web Development',
    description: 'Custom web applications built with modern technologies and best practices.',
    features: [
      'Responsive Design',
      'Performance Optimization',
      'Clean Code Architecture',
      'SEO Friendly',
      'Cross-browser Compatible',
      'Fast Loading Times'
    ],
    price: '$2,500+',
    priceNote: 'starting at',
    popular: true
  },
  {
    icon: '📱',
    title: 'Mobile Development',
    description: 'Cross-platform mobile applications that provide native-like experiences.',
    features: [
      'iOS & Android',
      'Native Performance',
      'Offline Capability',
      'App Store Deployment',
      'Push Notifications',
      'API Integration'
    ],
    price: '$3,500+',
    priceNote: 'starting at'
  },
  {
    icon: '🎨',
    title: 'UI/UX Design',
    description: 'Beautiful and intuitive user interfaces that enhance user experience.',
    features: [
      'User Research',
      'Wireframing',
      'Prototyping',
      'Design Systems',
      'User Testing',
      'Design Handoff'
    ],
    price: '$1,800+',
    priceNote: 'starting at'
  },
  {
    icon: '🔧',
    title: 'Consulting',
    description: 'Technical guidance and architecture planning for your projects.',
    features: [
      'Code Reviews',
      'Architecture Planning',
      'Performance Audits',
      'Best Practices',
      'Team Training',
      'Technical Planning'
    ],
    price: '$120',
    priceNote: '/hour'
  },
  {
    icon: '⚡',
    title: 'Performance Optimization',
    description: 'Optimize your applications for speed and better user experience.',
    features: [
      'Speed Optimization',
      'Bundle Analysis',
      'Caching Strategies',
      'CDN Setup',
      'Database Optimization',
      'Performance Monitoring'
    ],
    price: '$1,200+',
    priceNote: 'per project'
  },
  {
    icon: '🔒',
    title: 'Security Audit',
    description: 'Implement security best practices to protect your applications.',
    features: [
      'Security Audits',
      'Data Protection',
      'Authentication Setup',
      'Security Headers',
      'Vulnerability Testing',
      'Compliance Check'
    ],
    price: '$900+',
    priceNote: 'per audit'
  }
]

const process = [
  {
    title: 'Discovery & Planning',
    description: 'We start by understanding your goals, target audience, and project requirements.',
    details: [
      'Project requirements analysis',
      'Target audience research',
      'Competitive analysis',
      'Project timeline planning'
    ]
  },
  {
    title: 'Design & Prototyping',
    description: 'Creating wireframes, mockups, and interactive prototypes to visualize the final product.',
    details: [
      'User experience design',
      'User interface design',
      'Interactive prototyping',
      'Design system creation'
    ]
  },
  {
    title: 'Development',
    description: 'Turning designs into functional, responsive, and performant code.',
    details: [
      'Frontend development',
      'Backend development',
      'API integration',
      'Responsive implementation'
    ]
  },
  {
    title: 'Testing & Quality Assurance',
    description: 'Thorough testing to ensure everything works perfectly across all devices and browsers.',
    details: [
      'Functionality testing',
      'Performance testing',
      'Cross-browser testing',
      'User acceptance testing'
    ]
  },
  {
    title: 'Deployment & Launch',
    description: 'Deploying the project to production and ensuring a smooth launch.',
    details: [
      'Production deployment',
      'Domain configuration',
      'SSL certificate setup',
      'Performance monitoring'
    ]
  },
  {
    title: 'Maintenance & Support',
    description: 'Ongoing support and maintenance to keep your project running smoothly.',
    details: [
      'Regular updates',
      'Security patches',
      'Performance monitoring',
      'Technical support'
    ]
  }
]

const faqs = [
  {
    question: 'How long does a typical project take?',
    answer: 'Project timelines vary based on complexity. A simple website might take 2-4 weeks, while a complex web application could take 2-6 months. We\'ll provide a detailed timeline during the discovery phase.'
  },
  {
    question: 'Do you work with clients remotely?',
    answer: 'Yes, I work with clients worldwide through video calls, email, and project management tools. Remote collaboration has been my primary way of working for years.'
  },
  {
    question: 'What technologies do you use?',
    answer: 'I primarily work with modern technologies like Vue.js, Nuxt.js, React, Next.js, TypeScript, Tailwind CSS, Node.js, and various databases. I choose the best stack for each project\'s specific needs.'
  },
  {
    question: 'Do you provide ongoing maintenance?',
    answer: 'Yes, I offer maintenance packages that include updates, security monitoring, performance optimization, and technical support to keep your project running smoothly.'
  },
  {
    question: 'Can you work with existing teams?',
    answer: 'Absolutely! I frequently collaborate with in-house teams, other agencies, and freelancers. I can adapt to your existing workflows and communication tools.'
  }
]
</script>

<style scoped>
.gradient-text {
  background: linear-gradient(135deg, #8b5cf6, #eab308);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
</style>