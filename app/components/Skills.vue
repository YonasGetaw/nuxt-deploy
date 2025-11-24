<template>
  <section id="skills" class="relative py-20 overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
    <!-- Animated Background -->
    <div class="absolute inset-0 overflow-hidden">
      <!-- Floating Tech Icons -->
      <div 
        v-for="(icon, index) in floatingIcons" 
        :key="index"
        class="absolute text-2xl opacity-10 dark:opacity-5 animate-float"
        :style="{
          left: `${icon.x}%`,
          top: `${icon.y}%`,
          animationDelay: `${icon.delay}s`,
          animationDuration: `${icon.duration}s`
        }"
      >
        {{ icon.symbol }}
      </div>

      <!-- Gradient Orbs -->
      <div class="absolute top-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse-slow"></div>
      <div class="absolute bottom-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse-slow" style="animation-delay: 2s;"></div>
      <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-pulse-slow" style="animation-delay: 4s;"></div>
    </div>

    <div class="relative z-10 container mx-auto px-6">
      <!-- Section Header -->
      <div class="text-center mb-20">
        <div class="inline-flex items-center space-x-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/30 rounded-full mb-6 animate-fade-in">
          <div class="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
          <span class="text-sm font-medium text-blue-700 dark:text-blue-300">Technical Expertise</span>
        </div>
        <h2 class="text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6 animate-slide-up">
          My <span class="bg-gradient-to-r from-pink-600 to-pink-600 bg-clip-text text-transparent">Digital Skills</span>
        </h2>
        <p class="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed animate-fade-in" style="animation-delay: 0.2s;">
          Mastering the tools and technologies that power modern digital experiences. 
          From frontend elegance to high-performance backend systems.
        </p>
      </div>

      <!-- Core Technologies Size Visualization -->
      <div class="mb-16 animate-fade-in">
        <h3 class="text-3xl font-bold text-slate-900 dark:text-white text-center mb-8">Core Technologies Expertise</h3>
        <div class="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200 dark:border-slate-700">
          <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div
              v-for="tech in coreTechnologies"
              :key="tech.name"
              class="text-center group cursor-pointer"
              @mouseenter="hoveredTech = tech.name"
              @mouseleave="hoveredTech = null"
            >
              <div class="relative inline-block mb-4">
                <!-- Size Visualization Circle -->
                <div 
                  class="rounded-full mx-auto transition-all duration-500 ease-out flex items-center justify-center"
                  :class="tech.sizeClass"
                  :style="{ 
                    width: `${tech.size}px`, 
                    height: `${tech.size}px`,
                    backgroundColor: tech.color
                  }"
                >
                  <img 
                    :src="tech.logo" 
                    :alt="tech.name"
                    class="w-1/2 h-1/2 object-contain transition-transform duration-300 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
              </div>
              <h4 class="font-semibold text-slate-900 dark:text-white mb-2 text-lg">{{ tech.name }}</h4>
              <div class="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">{{ tech.level }}%</div>
              <div class="text-sm text-slate-600 dark:text-slate-400">{{ tech.experience }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Database & Tools Size Visualization -->
      <div class="mb-16 animate-fade-in">
        <h3 class="text-3xl font-bold text-slate-900 dark:text-white text-center mb-8">Databases & Development Tools</h3>
        <div class="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200 dark:border-slate-700">
          <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div
              v-for="tech in databaseTools"
              :key="tech.name"
              class="text-center group cursor-pointer"
              @mouseenter="hoveredTech = tech.name"
              @mouseleave="hoveredTech = null"
            >
              <div class="relative inline-block mb-4">
                <!-- Size Visualization Circle -->
                <div 
                  class="rounded-full mx-auto transition-all duration-500 ease-out flex items-center justify-center"
                  :class="tech.sizeClass"
                  :style="{ 
                    width: `${tech.size}px`, 
                    height: `${tech.size}px`,
                    backgroundColor: tech.color
                  }"
                >
                  <img 
                    :src="tech.logo" 
                    :alt="tech.name"
                    class="w-1/2 h-1/2 object-contain transition-transform duration-300 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
              </div>
              <h4 class="font-semibold text-slate-900 dark:text-white mb-2 text-lg">{{ tech.name }}</h4>
              <div class="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">{{ tech.level }}%</div>
              <div class="text-sm text-slate-600 dark:text-slate-400">{{ tech.experience }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Laravel Specialization Section -->
      <div class="mb-16 animate-fade-in">
        <div class="bg-gradient-to-br from-pink-500 to-pink-600 rounded-2xl p-8 text-white">
          <div class="flex items-center mb-6">
            <div class="w-20 h-20 mr-6 bg-white rounded-2xl flex items-center justify-center p-4">
              <img 
                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-plain.svg" 
                alt="Laravel"
                class="w-12 h-12 object-contain"
                loading="lazy"
              />
            </div>
            <div>
              <h3 class="text-3xl font-bold mb-2">Laravel Specialist</h3>
              <p class="text-red-100 text-lg">Elegant PHP Web Application Development</p>
            </div>
          </div>
          
          <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            <div 
              v-for="feature in laravelFeatures"
              :key="feature.name"
              class="bg-white/20 backdrop-blur-sm rounded-2xl p-4 text-center hover:scale-105 transition-transform duration-300"
            >
              <div class="text-2xl mb-2">{{ feature.icon }}</div>
              <div class="text-lg font-semibold mb-1">{{ feature.name }}</div>
              <div class="text-sm text-red-200">{{ feature.description }}</div>
            </div>
          </div>
          
          <p class="text-red-100 text-lg leading-relaxed">
            Building elegant, maintainable web applications with Laravel PHP framework. 
            Expertise in MVC architecture, Eloquent ORM, and modern PHP development practices 
            for scalable and robust applications.
          </p>
        </div>
      </div>

      <!-- Skills Navigation -->
      <div class="flex flex-wrap justify-center gap-4 mb-12 animate-fade-in" style="animation-delay: 0.4s;">
        <button
          v-for="category in skillCategories"
          :key="category.id"
          @click="activeCategory = category.id"
          class="px-6 py-3 rounded-2xl font-semibold transition-all duration-300 hover:scale-105"
          :class="activeCategory === category.id 
            ? 'bg-pink-600 text-white shadow-lg shadow-blue-500/25' 
            : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-blue-500'"
        >
          {{ category.name }}
        </button>
      </div>

      <!-- Skills Grid -->
      <div class="grid lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-16">
        <div
          v-for="(skill, index) in filteredSkills"
          :key="skill.name"
          class="group animate-scale-up"
          :style="`animation-delay: ${index * 0.1}s`"
        >
          <!-- Rectangular Skill Card -->
          <div class="relative bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border border-slate-200 dark:border-slate-700 hover:shadow-xl transition-all duration-500 hover:scale-105 h-full flex flex-col">
            <!-- Skill Header with Logo and Title -->
            <div class="flex items-center space-x-4 mb-4">
              <div class="w-16 h-16 rounded-xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center p-3 group-hover:scale-110 transition-transform duration-300">
                <img 
                  :src="skill.logo" 
                  :alt="skill.name"
                  class="w-8 h-8 object-contain"
                  loading="lazy"
                />
              </div>
              <div class="flex-1">
                <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-1">{{ skill.name }}</h3>
                <p class="text-sm text-slate-500 dark:text-slate-400">{{ skill.category }}</p>
              </div>
              <div class="text-2xl font-bold text-blue-600 dark:text-blue-400">{{ skill.level }}%</div>
            </div>

            <!-- Progress Bar -->
            <div class="mb-4">
              <div class="flex justify-between text-sm text-slate-600 dark:text-slate-400 mb-2">
                <span>Proficiency</span>
                <span>{{ skill.level }}%</span>
              </div>
              <div class="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
                <div 
                  class="h-2 rounded-full transition-all duration-1000 ease-out"
                  :class="skill.color"
                  :style="{ width: '0%' }"
                  ref="progressBars"
                ></div>
              </div>
            </div>

            <!-- Skill Description -->
            <p class="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4 flex-1">
              {{ skill.description }}
            </p>

            <!-- Related Technologies -->
            <div class="flex flex-wrap gap-1">
              <span
                v-for="tech in skill.technologies"
                :key="tech"
                class="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs rounded-lg border border-slate-200 dark:border-slate-600"
              >
                {{ tech }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Skills Comparison Chart -->
      <div class="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200 dark:border-slate-700 mb-16 animate-fade-in">
        <h3 class="text-3xl font-bold text-slate-900 dark:text-white text-center mb-8">Top Skills Overview</h3>
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="skill in topSkills"
            :key="skill.name"
            class="text-center group cursor-pointer bg-slate-50 dark:bg-slate-700 rounded-2xl p-6 hover:shadow-lg transition-all duration-300"
            @mouseenter="hoveredSkill = skill.name"
            @mouseleave="hoveredSkill = null"
          >
            <div class="w-16 h-16 mx-auto mb-4 rounded-xl bg-white dark:bg-slate-600 flex items-center justify-center p-3">
              <img 
                :src="skill.logo" 
                :alt="skill.name"
                class="w-8 h-8 object-contain"
                loading="lazy"
              />
            </div>
            <h4 class="font-semibold text-slate-900 dark:text-white mb-2 text-lg">{{ skill.name }}</h4>
            <div class="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">{{ skill.level }}%</div>
            <div class="w-full bg-slate-200 dark:bg-slate-600 rounded-full h-2">
              <div 
                class="h-2 rounded-full transition-all duration-1000"
                :class="skill.color"
                :style="{ width: `${skill.level}%` }"
              ></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Technology Stack -->
      <div class="mb-16 animate-fade-in">
        <h3 class="text-3xl font-bold text-slate-900 dark:text-white text-center mb-12">Technology Ecosystem</h3>
        
        <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          <div
            v-for="tech in technologyStack"
            :key="tech.name"
            class="group text-center"
          >
            <div class="bg-white dark:bg-slate-800 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-lg transition-all duration-300 hover:scale-105">
              <div class="w-12 h-12 mx-auto mb-3 rounded-lg bg-slate-100 dark:bg-slate-700 flex items-center justify-center p-2">
                <img 
                  :src="tech.logo" 
                  :alt="tech.name"
                  class="w-6 h-6 object-contain"
                  loading="lazy"
                />+
              </div>
              <div class="text-sm font-semibold text-slate-700 dark:text-slate-300">{{ tech.name }}</div>
              <div class="text-xs text-slate-500 dark:text-slate-500 mt-1">{{ tech.category }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Continuous Learning -->
      <div class="text-center mt-16 animate-fade-in">
        <div class="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200 dark:border-slate-700">
          <h3 class="text-3xl font-bold text-slate-900 dark:text-white mb-4">Always Learning, Always Growing</h3>
          <p class="text-xl text-slate-600 dark:text-slate-400 mb-6">
            Technology evolves rapidly, and so do I. Currently exploring:
          </p>
          <div class="flex flex-wrap justify-center gap-3">
            <span
              v-for="tech in learningNext"
              :key="tech"
              class="px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-xl font-semibold border border-blue-200 dark:border-blue-800 hover:scale-105 transition-transform duration-300"
            >
              {{ tech }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
// Reactive data
const activeCategory = ref('all')
const hoveredSkill = ref(null)
const hoveredTech = ref(null)
const progressBars = ref([])

// Floating icons for background
const floatingIcons = ref([
  { symbol: '{}', x: 10, y: 20, delay: 0, duration: 15 },
  { symbol: '</>', x: 85, y: 30, delay: 2, duration: 18 },
  { symbol: '⚡', x: 25, y: 70, delay: 4, duration: 12 },
  { symbol: '🎨', x: 75, y: 60, delay: 6, duration: 20 },
  { symbol: '🚀', x: 15, y: 50, delay: 8, duration: 16 },
  { symbol: '🔧', x: 90, y: 80, delay: 10, duration: 14 }
])

// Core Technologies with Size Visualization - FIXED LOGOS
const coreTechnologies = [
  {
    name: 'Vue.js',
    level: 95,
    size: 120, // Largest - primary framework
    sizeClass: 'text-white',
    color: '#4FC08D',
    logo: 'https://vuejs.org/images/logo.png',
    experience: '4+ years'
  },
  {
    name: 'Laravel',
    level: 88,
    size: 110, // Second largest - strong expertise
    sizeClass: 'text-white',
    color: '#FF2D20',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-plain.svg',
    experience: '3+ years'
  },
  {
    name: 'TypeScript',
    level: 85,
    size: 100, // Third largest - strong skills
    sizeClass: 'text-white',
    color: '#3178C6',
    logo: 'https://www.typescriptlang.org/icons/icon-512x512.png',
    experience: '3+ years'
  },
  {
    name: 'Figma',
    level: 90,
    size: 105, // Large - design expertise
    sizeClass: 'text-white',
    color: '#F24E1E',
    logo: 'https://static.figma.com/app/icon/1/touch-180.png',
    experience: '3+ years'
  }
]

// Database & Tools with Size Visualization - FIXED DOCKER LOGO
const databaseTools = [
  {
    name: 'MongoDB',
    level: 85,
    size: 110, // Large - primary database
    sizeClass: 'text-white',
    color: '#47A248',
    logo: 'https://webimages.mongodb.com/_com_assets/cms/kuyjf3vea2hg34taa-horizontal_default_slate_blue.svg',
    experience: '3+ years'
  },
  {
    name: 'GitHub',
    level: 90,
    size: 105, // Large - essential tool
    sizeClass: 'text-white',
    color: '#181717',
    logo: 'https://github.com/fluidicon.png',
    experience: '4+ years'
  },
  {
    name: 'Node.js',
    level: 88,
    size: 100, // Large - runtime environment
    sizeClass: 'text-white',
    color: '#339933',
    logo: 'https://nodejs.org/static/images/logo.svg',
    experience: '4+ years'
  },
  {
    name: 'Docker',
    level: 80,
    size: 95, // Medium - containerization
    sizeClass: 'text-white',
    color: '#2496ED',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
    experience: '3+ years'
  }
]

// Laravel Specialization Features
const laravelFeatures = [
  { name: 'Eloquent ORM', description: 'Database Management', icon: '💾' },
  { name: 'MVC Architecture', description: 'Clean Structure', icon: '🏗️' },
  { name: 'Artisan CLI', description: 'Powerful Tools', icon: '⚡' },
  { name: 'Blade Templates', description: 'Elegant Views', icon: '🎨' },
  { name: 'Authentication', description: 'Security Systems', icon: '🔐' },
  { name: 'API Development', description: 'RESTful Services', icon: '🔗' }
]

// Skill categories
const skillCategories = [
  { id: 'all', name: 'All Skills' },
  { id: 'frontend', name: 'Frontend' },
  { id: 'backend', name: 'Backend' },
  { id: 'tools', name: 'Dev Tools' },
  { id: 'design', name: 'Design' }
]

// Main skills data - FIXED LARAVEL AND DOCKER LOGOS
const skills = [
  {
    name: 'Vue.js',
    category: 'frontend',
    level: 95,
    description: 'Building reactive, component-based user interfaces with modern Vue ecosystem.',
    technologies: ['Vue 3', 'Composition API', 'Vue Router', 'Pinia'],
    logo: 'https://vuejs.org/images/logo.png',
    color: 'bg-gradient-to-r from-green-500 to-emerald-500'
  },
  {
    name: 'Figma',
    category: 'design',
    level: 90,
    description: 'Creating intuitive user interfaces and design systems with collaborative design tools.',
    technologies: ['UI Design', 'Prototyping', 'Design Systems', 'Wireframing'],
    logo: 'https://static.figma.com/app/icon/1/touch-180.png',
    color: 'bg-gradient-to-r from-purple-500 to-pink-500'
  },
  {
    name: 'TypeScript',
    category: 'frontend',
    level: 85,
    description: 'Writing type-safe JavaScript for better development experience and maintainability.',
    technologies: ['Type System', 'Generics', 'Decorators', 'TSX'],
    logo: 'https://www.typescriptlang.org/icons/icon-512x512.png',
    color: 'bg-gradient-to-r from-blue-600 to-blue-400'
  },
  {
    name: 'Laravel',
    category: 'backend',
    level: 88,
    description: 'Building elegant web applications with PHP framework and modern development tools.',
    technologies: ['Eloquent ORM', 'Blade', 'Artisan', 'Migrations'],
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-plain.svg',
    color: 'bg-gradient-to-r from-red-500 to-red-700'
  },
  {
    name: 'C++',
    category: 'backend',
    level: 82,
    description: 'Developing high-performance system applications and algorithms with C++.',
    technologies: ['STL', 'OOP', 'Templates', 'Memory Management'],
    logo: 'https://upload.wikimedia.org/wikipedia/commons/1/18/ISO_C%2B%2B_Logo.svg',
    color: 'bg-gradient-to-r from-blue-800 to-blue-600'
  },
  {
    name: 'Node.js',
    category: 'backend',
    level: 88,
    description: 'Building scalable server-side applications and APIs with JavaScript runtime.',
    technologies: ['Express', 'REST APIs', 'WebSockets', 'Streams'],
    logo: 'https://nodejs.org/static/images/logo.svg',
    color: 'bg-gradient-to-r from-green-600 to-green-400'
  },
  {
    name: 'Python',
    category: 'backend',
    level: 80,
    description: 'Developing backend services, data analysis, and automation scripts.',
    technologies: ['Django', 'Flask', 'Pandas', 'FastAPI'],
    logo: 'https://www.python.org/static/community_logos/python-logo.png',
    color: 'bg-gradient-to-r from-yellow-500 to-blue-500'
  },
  {
    name: 'MongoDB',
    category: 'database',
    level: 85,
    description: 'Working with document-based NoSQL databases for flexible data structures.',
    technologies: ['Aggregation', 'Indexing', 'Replication', 'Sharding'],
    logo: 'https://webimages.mongodb.com/_com_assets/cms/kuyjf3vea2hg34taa-horizontal_default_slate_blue.svg',
    color: 'bg-gradient-to-r from-green-500 to-green-700'
  },
  {
    name: 'PostgreSQL',
    category: 'database',
    level: 75,
    description: 'Managing relational databases with advanced SQL features and performance.',
    technologies: ['Complex Queries', 'Transactions', 'Indexing', 'JSONB'],
    logo: 'https://www.postgresql.org/media/img/about/press/elephant.png',
    color: 'bg-gradient-to-r from-blue-700 to-blue-900'
  },
  {
    name: 'GitHub',
    category: 'tools',
    level: 90,
    description: 'Version control platform for collaborative development and project management.',
    technologies: ['Git', 'CI/CD', 'Actions', 'Projects'],
    logo: 'https://github.com/fluidicon.png',
    color: 'bg-gradient-to-r from-gray-800 to-black'
  },
  {
    name: 'Docker',
    category: 'tools',
    level: 80,
    description: 'Containerizing applications for consistent development and deployment.',
    technologies: ['Dockerfile', 'Compose', 'Swarm', 'Registry'],
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
    color: 'bg-gradient-to-r from-blue-500 to-cyan-500'
  },
  {
    name: 'CSS',
    category: 'frontend',
    level: 90,
    description: 'Styling modern web applications with advanced CSS features and methodologies.',
    technologies: ['Flexbox', 'Grid', 'Animations', 'Responsive'],
    logo: 'https://upload.wikimedia.org/wikipedia/commons/6/62/CSS3_logo.svg',
    color: 'bg-gradient-to-r from-blue-500 to-purple-500'
  }
]

// Top skills for comparison
const topSkills = [
  { 
    name: 'Vue.js', 
    level: 95, 
    logo: 'https://vuejs.org/images/logo.png', 
    color: 'bg-gradient-to-r from-green-500 to-emerald-500' 
  },
  { 
    name: 'Figma', 
    level: 90, 
    logo: 'https://static.figma.com/app/icon/1/touch-180.png', 
    color: 'bg-gradient-to-r from-purple-500 to-pink-500' 
  },
  { 
    name: 'Laravel', 
    level: 88, 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-plain.svg', 
    color: 'bg-gradient-to-r from-red-500 to-red-700' 
  },
  { 
    name: 'TypeScript', 
    level: 85, 
    logo: 'https://www.typescriptlang.org/icons/icon-512x512.png', 
    color: 'bg-gradient-to-r from-blue-600 to-blue-400' 
  }
]

// Technology stack grid - FIXED LARAVEL AND DOCKER LOGOS
const technologyStack = [
  { 
    name: 'HTML5', 
    category: 'Frontend', 
    logo: 'https://www.w3.org/html/logo/downloads/HTML5_Logo.svg' 
  },
  { 
    name: 'CSS3', 
    category: 'Frontend', 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/6/62/CSS3_logo.svg' 
  },
  { 
    name: 'JavaScript', 
    category: 'Frontend', 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png' 
  },
  { 
    name: 'Sass', 
    category: 'Frontend', 
    logo: 'https://sass-lang.com/assets/img/styleguide/seal-color.png' 
  },
  { 
    name: 'Bootstrap', 
    category: 'Frontend', 
    logo: 'https://getbootstrap.com/docs/5.3/assets/brand/bootstrap-logo-shadow.png' 
  },
  { 
    name: 'Vue.js', 
    category: 'Frontend', 
    logo: 'https://vuejs.org/images/logo.png' 
  },
  { 
    name: 'Figma', 
    category: 'Design', 
    logo: 'https://static.figma.com/app/icon/1/touch-180.png' 
  },
  { 
    name: 'Node.js', 
    category: 'Backend', 
    logo: 'https://nodejs.org/static/images/logo.svg' 
  },
  { 
    name: 'Laravel', 
    category: 'Backend', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-plain.svg' 
  },
  { 
    name: 'MySQL', 
    category: 'Database', 
    logo: 'https://www.mysql.com/common/logos/logo-mysql-170x115.png' 
  },
  { 
    name: 'Redis', 
    category: 'Database', 
    logo: 'https://redis.com/wp-content/themes/wpx/assets/images/logo-redis.svg' 
  },
  { 
    name: 'Docker', 
    category: 'Tools', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' 
  }
]

// Currently learning
const learningNext = [
  'Advanced Vue 3',
  'System Architecture',
  'Performance Optimization',
  'Cloud Native Development',
  'Machine Learning'
]

// Computed
const filteredSkills = computed(() => {
  if (activeCategory.value === 'all') return skills
  return skills.filter(skill => skill.category === activeCategory.value)
})

// Animate progress bars on mount
onMounted(() => {
  setTimeout(() => {
    progressBars.value.forEach((bar, index) => {
      if (bar) {
        const skill = filteredSkills.value[index]
        if (skill) {
          bar.style.width = `${skill.level}%`
        }
      }
    })
  }, 500)
})
</script>

<style scoped>
/* Custom Animations */
@keyframes float {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
  }
  50% {
    transform: translateY(-20px) rotate(5deg);
  }
}

.animate-float {
  animation: float 6s ease-in-out infinite;
}

.animate-pulse-slow {
  animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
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

/* Smooth transitions */
section * {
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
  background: #cbd5e1;
  border-radius: 4px;
}

.dark ::-webkit-scrollbar-track {
  background: #1e293b;
}

.dark ::-webkit-scrollbar-thumb {
  background: #475569;
}
</style>