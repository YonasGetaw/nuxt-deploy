<template>
  <!-- Services Section -->
  <section id="services" class="py-20 relative overflow-hidden bg-white dark:bg-slate-900">
    <div class="container mx-auto px-6 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <h2 class="text-4xl md:text-6xl font-black text-slate-900 dark:text-white mb-6">
          Services &
          <span class="block bg-gradient-to-r from-pink-600 to-pink-600 bg-clip-text text-transparent">
            Technologies
          </span>
        </h2>
        <p class="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
          Professional development services using industry-standard technologies and frameworks
        </p>
      </div>

      <!-- Services Grid -->
      <div class="grid lg:grid-cols-3 gap-8">
        <!-- Frontend Development -->
        <div class="group relative bg-white dark:bg-slate-800 rounded-2xl p-8 border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-400 transition-all duration-500 hover:scale-105 shadow-lg hover:shadow-xl">
          <!-- Service Header -->
          <div class="text-center mb-8">
            <h3 class="text-2xl font-bold text-slate-900 dark:text-white mb-4">Frontend Development</h3>
            <p class="text-slate-600 dark:text-slate-400">Modern, responsive user interfaces</p>
          </div>

          <!-- Technology Logos -->
          <div class="grid grid-cols-3 gap-4 mb-6">
            <div class="flex flex-col items-center p-4 bg-slate-50 dark:bg-slate-700 rounded-xl group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 transition-colors">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" 
                   alt="React" 
                   class="w-12 h-12 mb-2" />
              <span class="text-sm font-medium text-slate-700 dark:text-slate-300">React</span>
            </div>
            <div class="flex flex-col items-center p-4 bg-slate-50 dark:bg-slate-700 rounded-xl group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 transition-colors">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg" 
                   alt="Vue.js" 
                   class="w-12 h-12 mb-2" />
              <span class="text-sm font-medium text-slate-700 dark:text-slate-300">Vue.js</span>
            </div>
            <div class="flex flex-col items-center p-4 bg-slate-50 dark:bg-slate-700 rounded-xl group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 transition-colors">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" 
                   alt="TypeScript" 
                   class="w-12 h-12 mb-2" />
              <span class="text-sm font-medium text-slate-700 dark:text-slate-300">TypeScript</span>
            </div>
          </div>

          <!-- Features -->
          <ul class="space-y-3">
            <li class="flex items-center text-slate-600 dark:text-slate-400">
              <svg class="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
              Responsive Web Design
            </li>
            <li class="flex items-center text-slate-600 dark:text-slate-400">
              <svg class="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
              Single Page Applications
            </li>
            <li class="flex items-center text-slate-600 dark:text-slate-400">
              <svg class="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
              Progressive Web Apps
            </li>
          </ul>
        </div>

        <!-- Backend Development -->
        <div class="group relative bg-white dark:bg-slate-800 rounded-2xl p-8 border border-slate-200 dark:border-slate-700 hover:border-green-500 dark:hover:border-green-400 transition-all duration-500 hover:scale-105 shadow-lg hover:shadow-xl">
          <!-- Service Header -->
          <div class="text-center mb-8">
            <h3 class="text-2xl font-bold text-slate-900 dark:text-white mb-4">Backend Development</h3>
            <p class="text-slate-600 dark:text-slate-400">Scalable server-side solutions</p>
          </div>

          <!-- Technology Logos -->
          <div class="grid grid-cols-3 gap-4 mb-6">
            <div class="flex flex-col items-center p-4 bg-slate-50 dark:bg-slate-700 rounded-xl group-hover:bg-green-50 dark:group-hover:bg-green-900/20 transition-colors">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" 
                   alt="Node.js" 
                   class="w-12 h-12 mb-2" />
              <span class="text-sm font-medium text-slate-700 dark:text-slate-300">Node.js</span>
            </div>
            <div class="flex flex-col items-center p-4 bg-slate-50 dark:bg-slate-700 rounded-xl group-hover:bg-green-50 dark:group-hover:bg-green-900/20 transition-colors">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" 
                   alt="Express.js" 
                   class="w-12 h-12 mb-2" />
              <span class="text-sm font-medium text-slate-700 dark:text-slate-300">Express</span>
            </div>
            <div class="flex flex-col items-center p-4 bg-slate-50 dark:bg-slate-700 rounded-xl group-hover:bg-green-50 dark:group-hover:bg-green-900/20 transition-colors">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" 
                   alt="Python" 
                   class="w-12 h-12 mb-2" />
              <span class="text-sm font-medium text-slate-700 dark:text-slate-300">Python</span>
            </div>
          </div>

          <!-- Features -->
          <ul class="space-y-3">
            <li class="flex items-center text-slate-600 dark:text-slate-400">
              <svg class="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
              REST & GraphQL APIs
            </li>
            <li class="flex items-center text-slate-600 dark:text-slate-400">
              <svg class="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
              Database Design
            </li>
            <li class="flex items-center text-slate-600 dark:text-slate-400">
              <svg class="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
              Authentication Systems
            </li>
          </ul>
        </div>

        <!-- Database & Cloud -->
        <div class="group relative bg-white dark:bg-slate-800 rounded-2xl p-8 border border-slate-200 dark:border-slate-700 hover:border-purple-500 dark:hover:border-purple-400 transition-all duration-500 hover:scale-105 shadow-lg hover:shadow-xl">
          <!-- Service Header -->
          <div class="text-center mb-8">
            <h3 class="text-2xl font-bold text-slate-900 dark:text-white mb-4">Database & Cloud</h3>
            <p class="text-slate-600 dark:text-slate-400">Data storage and cloud infrastructure</p>
          </div>

          <!-- Technology Logos -->
          <div class="grid grid-cols-3 gap-4 mb-6">
            <div class="flex flex-col items-center p-4 bg-slate-50 dark:bg-slate-700 rounded-xl group-hover:bg-purple-50 dark:group-hover:bg-purple-900/20 transition-colors">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" 
                   alt="MongoDB" 
                   class="w-12 h-12 mb-2" />
              <span class="text-sm font-medium text-slate-700 dark:text-slate-300">MongoDB</span>
            </div>
            <div class="flex flex-col items-center p-4 bg-slate-50 dark:bg-slate-700 rounded-xl group-hover:bg-purple-50 dark:group-hover:bg-purple-900/20 transition-colors">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" 
                   alt="PostgreSQL" 
                   class="w-12 h-12 mb-2" />
              <span class="text-sm font-medium text-slate-700 dark:text-slate-300">PostgreSQL</span>
            </div>
            <div class="flex flex-col items-center p-4 bg-slate-50 dark:bg-slate-700 rounded-xl group-hover:bg-purple-50 dark:group-hover:bg-purple-900/20 transition-colors">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg" 
                   alt="AWS" 
                   class="w-12 h-12 mb-2" />
              <span class="text-sm font-medium text-slate-700 dark:text-slate-300">AWS</span>
            </div>
          </div>

          <!-- Features -->
          <ul class="space-y-3">
            <li class="flex items-center text-slate-600 dark:text-slate-400">
              <svg class="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
              Database Optimization
            </li>
            <li class="flex items-center text-slate-600 dark:text-slate-400">
              <svg class="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
              Cloud Deployment
            </li>
            <li class="flex items-center text-slate-600 dark:text-slate-400">
              <svg class="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
              CI/CD Pipelines
            </li>
          </ul>
        </div>
      </div>

      <!-- Additional Technologies -->
      <div class="mt-16">
        <h3 class="text-2xl font-bold text-center text-slate-900 dark:text-white mb-8">Supported Technologies</h3>
        <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          <div v-for="tech in technologies" :key="tech.name" 
               class="flex flex-col items-center p-4 bg-slate-50 dark:bg-slate-800 rounded-xl hover:bg-white dark:hover:bg-slate-700 transition-colors group">
            <img :src="tech.logo" :alt="tech.name" class="w-10 h-10 mb-3 group-hover:scale-110 transition-transform" />
            <span class="text-sm font-medium text-slate-700 dark:text-slate-300 text-center">{{ tech.name }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
// Technologies data
const technologies = [
  { name: 'JavaScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { name: 'TypeScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
  { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'Vue.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg' },
  { name: 'Next.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
  { name: 'Nuxt.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nuxtjs/nuxtjs-original.svg' },
  { name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
  { name: 'Express', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
  { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
  { name: 'MongoDB', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
  { name: 'PostgreSQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
  { name: 'MySQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
  { name: 'AWS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg' },
  { name: 'Docker', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
  { name: 'Git', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
  { name: 'Tailwind', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg' },
  { name: 'Sass', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg' },
  { name: 'Figma', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' }
]
</script>