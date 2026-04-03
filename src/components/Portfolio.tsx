import { useState } from 'react';
import { FiGrid, FiList, FiX, FiChevronLeft, FiChevronRight, FiExternalLink } from 'react-icons/fi';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import '../styles/Portfolio.css';

interface ProjectLink {
  label: string;
  url: string;
}

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  categories: string[];
  links: ProjectLink[];
}

const allProjects: Project[] = [
  {
    id: 1, title: 'Channel R - Music Streaming Application',
    description: 'Live from Seattle, USA, Channel R plays a unique mix of music you won\'t hear anywhere else - our favorites right now & from the last decade + new & trending music including your requests every hour.',
    image: 'https://work.mobidudes.in/KK/portfolio/public/uploads/portflio/17212886700.gif',
    categories: ['IOS', 'Android'],
    links: [
      { label: 'View Android', url: 'https://play.google.com/store/apps/details?id=com.techunk.channelr' },
      { label: 'View IOS', url: 'https://apps.apple.com/us/app/channel-r-radio/id1551667854' },
    ],
  },
  {
    id: 2, title: 'My Daily Spend - Money Spend Tracking App',
    description: 'Take control of your finances with Daily Spend, the ultimate expense manager and budget planner app! Whether you\'re managing personal finances or tracking business expenses, this app is designed to simplify your money management process.',
    image: 'https://work.mobidudes.in/KK/portfolio/public/uploads/portflio/17212891410.gif',
    categories: ['IOS'],
    links: [{ label: 'View IOS', url: 'https://apps.apple.com/in/app/my-daily-spend/id6478913241' }],
  },
  {
    id: 3, title: 'Mowing and Plowing: On-Demand',
    description: 'Mowing & Plowing Lawn Care APP is the most convenient way to hire Lawn mowers and Snow removal specialists in your area. We connect neighbors who need snow removal and Lawn mowing with Local Insured Contractors.',
    image: 'https://work.mobidudes.in/KK/portfolio/public/uploads/portflio/17212888890.gif',
    categories: ['Website'],
    links: [{ label: 'View Website', url: 'https://mowingandplowing.com/' }],
  },
  {
    id: 4, title: 'MotorCar App | Car Service Provider',
    description: 'MotorCar UAE is an innovative mobile APP developed to help connect UAE\'s car owners with hundreds of service providers such as auto workshops, insurance providers, mechanics, aftermarket auto parts, etc.',
    image: 'https://work.mobidudes.in/KK/portfolio/public/uploads/portflio/17212986950.gif',
    categories: ['IOS', 'Android'],
    links: [
      { label: 'View Android', url: 'https://play.google.com/store/apps/details?id=com.cw.motorcar' },
      { label: 'View IOS', url: 'https://apps.apple.com/in/app/motorcar/id1628079178' },
    ],
  },
  {
    id: 5, title: 'Moneytos - Money Transfer App',
    description: 'Moneytos is a Fintech company that provides cross border money transfer services that are quick and affordable. We ensure our customers are given a simple yet advanced platform that offers competitive prices with no hidden costs.',
    image: 'https://work.mobidudes.in/KK/portfolio/public/uploads/portflio/17212989370.gif',
    categories: ['IOS', 'Android', 'Website'],
    links: [
      { label: 'View Website', url: 'https://moneytos.com/' },
      { label: 'View Android', url: 'https://play.google.com/store/apps/details?id=com.cwx.moneytos' },
      { label: 'View IOS', url: 'https://apps.apple.com/us/app/moneytos/id6443949144' },
    ],
  },
  {
    id: 6, title: 'Kojo - Dating Mobile Application',
    description: 'Welcome to Kojo, the dating app designed to help you find meaningful connections with like-minded individuals. We created Kojo to simplify the process and help you find the perfect match.',
    image: 'https://work.mobidudes.in/KK/portfolio/public/uploads/portflio/17212996450.gif',
    categories: ['Android', 'Website'],
    links: [
      { label: 'View Website', url: 'https://kojo.fun/' },
      { label: 'View Android', url: 'https://play.google.com/store/apps/details?id=com.cw.kojo' },
    ],
  },
  {
    id: 7, title: 'Stayezy Hotel Booking Application',
    description: 'Book Farmhouses, Villas, Cottages, Condos and Apartments on per night basis. See video reels of the stay, check your distance, food options, and more before booking.',
    image: 'https://work.mobidudes.in/KK/portfolio/public/uploads/portflio/17212997300.gif',
    categories: ['Android'],
    links: [{ label: 'View Android', url: 'https://play.google.com/store/apps/details?id=com.cw.stayezy' }],
  },
  {
    id: 8, title: 'Bookt the Finest - Salon Booking App',
    description: 'Welcome to the Book The Finest App, your one-stop destination for booking the finest service providers! We provide a wide range of services from haircuts to dog walking and everything in between.',
    image: 'https://work.mobidudes.in/KK/portfolio/public/uploads/portflio/17213001860.gif',
    categories: ['IOS', 'Android', 'Website', 'Salon Booking System'],
    links: [
      { label: 'View Website', url: 'https://bookthefinest.com/' },
      { label: 'View Android', url: 'https://play.google.com/store/apps/details?id=com.cwt.bookthefinestuser&pli=1' },
      { label: 'View IOS', url: 'https://apps.apple.com/us/app/book-the-finest/id6448043487' },
    ],
  },
  {
    id: 9, title: 'Carwash 99 - Car Wash Service App',
    description: 'Carwash 99 is a brand of your service commitment 365 days a year 9am to 9pm. It caters to authentic value focus quality driven mobile vehicle related service in Canada.',
    image: 'https://work.mobidudes.in/KK/portfolio/public/uploads/portflio/17213014700.gif',
    categories: ['IOS', 'Android'],
    links: [
      { label: 'View Android', url: 'https://play.google.com/store/apps/details?id=com.cw.carwash99' },
      { label: 'View IOS', url: 'https://apps.apple.com/us/app/carwash-99/id6479245975' },
    ],
  },
  {
    id: 10, title: 'Fitness App Autofit',
    description: 'The application was designed and planned especially for you and includes a variety of content that will help you maintain a correct and most professional lifestyle on the way to your destination.',
    image: 'https://work.mobidudes.in/KK/portfolio/public/uploads/portflio/17213019550.gif',
    categories: ['IOS', 'Android', 'Website'],
    links: [
      { label: 'View Website', url: 'https://panel.auto-fit.co.il/' },
      { label: 'View Android', url: 'https://play.google.com/store/apps/details?id=com.cw.kobiifrach' },
      { label: 'View IOS', url: 'https://apps.apple.com/us/app/autofit/id6511219528' },
    ],
  },
  {
    id: 11, title: 'Hemlet Laundry - On Demand Laundry',
    description: 'If you are residing in London and looking for good Laundry service providers, then Hamlet Laundry is the best company. Services include Laundry, Wash and Iron, Dry Cleaning, Home and Bedding, and Shoe Repair.',
    image: 'https://work.mobidudes.in/KK/portfolio/public/uploads/portflio/17213055600.gif',
    categories: ['Android', 'Website'],
    links: [
      { label: 'View Website', url: 'https://hamletlaundry.com/' },
      { label: 'View Android', url: 'https://play.google.com/store/apps/details?id=com.hamletlaundry' },
    ],
  },
  {
    id: 12, title: 'eBooks for Kindle',
    description: 'Search for your favorite e-books across many different categories. Choose different countries and look for country specific e-books. Find variety of free e-books with all book related info.',
    image: 'https://work.mobidudes.in/KK/portfolio/public/uploads/portflio/17213056290.gif',
    categories: ['IOS'],
    links: [{ label: 'View IOS', url: 'https://apps.apple.com/us/app/ebooks-for-kindle/id1499607203' }],
  },
  {
    id: 13, title: 'PCG TopUp - Mobile Topup App',
    description: 'Mobile Top-Up is a service that allows you to send credit, recharge, airtime, and refill a mobile worldwide. PCG TOPUP is the fastest and easiest way to top-up any phone in over 140 countries.',
    image: 'https://work.mobidudes.in/KK/portfolio/public/uploads/portflio/17213072150.gif',
    categories: ['IOS', 'Android', 'Website'],
    links: [
      { label: 'View Website', url: 'https://pcglobalco.com/' },
      { label: 'View Android', url: 'https://play.google.com/store/apps/details?id=com.pcglobalco.pcgtopup' },
      { label: 'View IOS', url: 'https://apps.apple.com/us/app/pcg-topup/id1659402070' },
    ],
  },
  {
    id: 14, title: 'Kuwait Bus - Bus Traveller Guide',
    description: 'Offline maps from official sources. Usable even without internet connection and Wi-Fi. Easy to use, quick to find your place. Includes local guide and local foods guide.',
    image: 'https://work.mobidudes.in/KK/portfolio/public/uploads/portflio/17213072800.gif',
    categories: ['Android'],
    links: [{ label: 'View Android', url: 'https://play.google.com/store/apps/details?id=com.blogspot.metromapoffline.kuwaitbuskptccitybusroute' }],
  },
  {
    id: 15, title: 'HUB Controller',
    description: 'At HUB Controls we believe that you, and only you, should be in control of your bills. With this app you can keep tabs on and interact with your HUB Controls devices from anywhere.',
    image: 'https://work.mobidudes.in/KK/portfolio/public/uploads/portflio/17213075100.gif',
    categories: ['IOS', 'Android'],
    links: [
      { label: 'View Android', url: 'https://play.google.com/store/apps/details?id=com.thehubcontroller.hubcontroller' },
      { label: 'View IOS', url: 'https://apps.apple.com/us/app/the-hub-controller/id1124015333' },
    ],
  },
  {
    id: 16, title: 'Playnxt - Video Game Backlog Manager',
    description: 'Ever finish a video game and have a hard time deciding what to play next? Playnxt is the premium backlog management app with a continuously updated database of games.',
    image: 'https://work.mobidudes.in/KK/portfolio/public/uploads/portflio/17213075740.gif',
    categories: ['IOS'],
    links: [{ label: 'View IOS', url: 'https://apps.apple.com/in/app/playnxt/id6444549960' }],
  },
  {
    id: 17, title: 'Sinoy\'s Kitchen - Online Food App',
    description: 'Sinoys Kitchen is a South Indian restaurant in Milpitas, California, known for its authentic and delicious Kerala cuisine. Exceptional quality food with friendly and attentive service.',
    image: 'https://work.mobidudes.in/KK/portfolio/public/uploads/portflio/17213084440.gif',
    categories: ['IOS', 'Website'],
    links: [
      { label: 'View Website', url: 'https://sinoyskitchen.com/category/NTE=' },
      { label: 'View IOS', url: 'https://apps.apple.com/us/app/sinoys-kitchen/id6445889050' },
    ],
  },
  {
    id: 18, title: 'Crowd Risk Awareness',
    description: 'The app has three modes: learning mode for crowd density and flow, a test mode to assess learning and track progress, and a reporting mode to record and report crowd risks using the camera.',
    image: 'https://work.mobidudes.in/KK/portfolio/public/uploads/portflio/17213090190.gif',
    categories: ['IOS', 'Android'],
    links: [
      { label: 'View Android', url: 'https://play.google.com/store/apps/details?id=com.cwt.crowdriskanalysis' },
      { label: 'View IOS', url: 'https://apps.apple.com/us/app/crowd-risk-awareness/id6443787820' },
    ],
  },
  {
    id: 19, title: 'SoccerFamily',
    description: 'Features automatic push notifications for all next matches, results with scores, academy announcements, player statistics, and messages to parents and players.',
    image: 'https://work.mobidudes.in/KK/portfolio/public/uploads/portflio/17213097330.gif',
    categories: ['IOS', 'Android', 'Website'],
    links: [
      { label: 'View Website', url: 'https://www.soccerfamily.gr/' },
      { label: 'View Android', url: 'https://play.google.com/store/apps/details?id=com.cw.soccerfamily' },
      { label: 'View IOS', url: 'https://apps.apple.com/us/app/soccerfamily/id1529390966' },
    ],
  },
  {
    id: 20, title: 'TMI-Georgia',
    description: 'TMI-Georgia is a sex-ed app designed BY young people FOR young people. Get access to resources you need to know, whether sexually active or not.',
    image: 'https://work.mobidudes.in/KK/portfolio/public/uploads/portflio/17213105930.gif',
    categories: ['IOS', 'Android', 'Website'],
    links: [
      { label: 'View Website', url: 'https://tmi-ga.org/' },
      { label: 'View Android', url: 'https://play.google.com/store/apps/details?id=com.cw.tmigeorgia' },
      { label: 'View IOS', url: 'https://apps.apple.com/us/app/tmi-ga/id6467875635' },
    ],
  },
  {
    id: 21, title: 'Veggypoint - Dating App',
    description: 'Welcome to VeggyPoint - the innovative dating app by Veganer/Vegetarian and Flexitarian status. Be who you are and meet the right people, whether friendship or partners.',
    image: 'https://work.mobidudes.in/KK/portfolio/public/uploads/portflio/17213112290.gif',
    categories: ['IOS', 'Android', 'Website'],
    links: [
      { label: 'View Website', url: 'https://veggypoint.net/' },
      { label: 'View Android', url: 'https://play.google.com/store/apps/details?id=com.cw.veggypointapp' },
      { label: 'View IOS', url: 'https://apps.apple.com/in/app/veggypoint/id6447344498' },
    ],
  },
  {
    id: 22, title: 'Complaycoms - SMS Compliance App',
    description: 'ComplyComs is a SMS/text messaging app that sends an email copy of every message sent and received to a designated email account for compliance.',
    image: 'https://work.mobidudes.in/KK/portfolio/public/uploads/portflio/17213884170.gif',
    categories: ['IOS', 'Android'],
    links: [
      { label: 'View Android', url: 'https://play.google.com/store/apps/details?id=com.cw.complycoms&pli=1' },
      { label: 'View IOS', url: 'https://apps.apple.com/in/app/complycoms/id6448743355' },
    ],
  },
  {
    id: 23, title: 'Drivemeetups',
    description: 'Explore a world of local meetups across the country with DriveMeetups. Effortlessly connect to a vibrant community of enthusiasts and events.',
    image: 'https://work.mobidudes.in/KK/portfolio/public/uploads/portflio/17213885420.gif',
    categories: ['IOS', 'Android'],
    links: [
      { label: 'View Android', url: 'https://play.google.com/store/apps/details?id=com.cw.drivemeetups' },
      { label: 'View IOS', url: 'https://apps.apple.com/us/app/drivemeetups/id6475300888' },
    ],
  },
  {
    id: 24, title: 'Tic Tac Toe: Mind Game',
    description: 'Rediscover the timeless joy of this classic board game with our beautifully crafted and feature-packed Tic Tac Toe app. Perfect for players of all ages.',
    image: 'https://work.mobidudes.in/KK/portfolio/public/uploads/portflio/17213892370.gif',
    categories: ['Android'],
    links: [{ label: 'View Android', url: 'https://play.google.com/store/apps/details?id=com.cw.tictactoe&pli=1' }],
  },
  {
    id: 25, title: 'Speed Cameras - GPS Navigation',
    description: 'Drive with comfort using live alerts of traffic, car speedometer, maximum location accuracy, accident reports, crowded streets, and navigation on the map.',
    image: 'https://work.mobidudes.in/KK/portfolio/public/uploads/portflio/17213961000.gif',
    categories: ['IOS'],
    links: [{ label: 'View IOS', url: 'https://apps.apple.com/in/app/speed-cameras-gps-navigation/id1632860834' }],
  },
  {
    id: 26, title: 'Life Service - On Demand Home Service',
    description: 'Lifeservice is a virtual marketplace for both users and service providers. Users can acquire a wide range of services from professionals with easy communication.',
    image: 'https://work.mobidudes.in/KK/portfolio/public/uploads/portflio/17213917800.gif',
    categories: ['IOS'],
    links: [{ label: 'View IOS', url: 'https://apps.apple.com/in/app/life-service/id1625652107' }],
  },
  {
    id: 27, title: 'Radio and Music Streaming',
    description: 'Radio and Music Streaming application providing a seamless listening experience for users across the globe.',
    image: 'https://work.mobidudes.in/KK/portfolio/public/uploads/portflio/17213919050.gif',
    categories: ['IOS'],
    links: [{ label: 'View IOS', url: 'https://apps.apple.com/in/app/%E5%90%AC%E8%A7%81%E7%BA%BD%E7%BA%A6/id1605112434' }],
  },
  {
    id: 28, title: '775Times - Local News Platform',
    description: '775Times is a dynamic platform dedicated to capturing the essence and vibrancy of the Reno/Sparks area. Focusing on local events, cultural highlights, entertainment, and community stories.',
    image: 'https://work.mobidudes.in/KK/portfolio/public/uploads/portflio/17213922050.gif',
    categories: ['IOS', 'Android', 'Website'],
    links: [
      { label: 'View Website', url: 'https://775times.com/' },
      { label: 'View Android', url: 'https://play.google.com/store/apps/details?id=com.times775' },
      { label: 'View IOS', url: 'https://apps.apple.com/us/app/775times/id6499274934' },
    ],
  },
  {
    id: 29, title: 'Lonsmith Inspector',
    description: 'This app supports estimators in the Field. Capture 4 pictures per page with descriptions, add as many picture pages as you want for documentation and presentations.',
    image: 'https://work.mobidudes.in/KK/portfolio/public/uploads/portflio/17213922570.gif',
    categories: ['IOS'],
    links: [{ label: 'View IOS', url: 'https://apps.apple.com/us/app/lonsmith-inspector/id1555694065' }],
  },
  {
    id: 30, title: 'TurnUp - Social Events Platform',
    description: 'A platform created to inspire and connect those who want more out of their daily lives. Our passion is to connect everyone to the possibilities that surround them!',
    image: 'https://work.mobidudes.in/KK/portfolio/public/uploads/portflio/17213939050.gif',
    categories: ['IOS', 'Android', 'Website'],
    links: [
      { label: 'View Website', url: 'https://turnupllc.tech/' },
      { label: 'View Android', url: 'https://play.google.com/store/apps/details?id=com.cw.turnup.turnup' },
      { label: 'View IOS', url: 'https://apps.apple.com/in/app/turnup-social/id6448414871' },
    ],
  },
  {
    id: 31, title: 'MotorCar UAE - Figma UI/UX Design',
    description: 'Complete UI/UX design system for MotorCar UAE app — a car services marketplace connecting UAE car owners with workshops, mechanics, insurance providers, and aftermarket parts dealers.',
    image: 'https://work.mobidudes.in/KK/portfolio/public/uploads/portflio/17212986950.gif',
    categories: ['Figma Design'],
    links: [
      { label: 'View Figma', url: 'https://www.figma.com/' },
    ],
  },
  {
    id: 32, title: 'Bookt the Finest - Figma App Design',
    description: 'End-to-end Figma design for the Book The Finest salon booking platform — covering user flows, component libraries, and high-fidelity prototypes for iOS and Android screens.',
    image: 'https://work.mobidudes.in/KK/portfolio/public/uploads/portflio/17213001860.gif',
    categories: ['Figma Design'],
    links: [
      { label: 'View Figma', url: 'https://www.figma.com/' },
    ],
  },
  {
    id: 33, title: 'Moneytos - Landing Page',
    description: 'High-converting landing page for Moneytos, a Fintech cross-border money transfer platform. Built with performance and lead generation in mind, featuring animated stats, testimonials, and a clear CTA funnel.',
    image: 'https://work.mobidudes.in/KK/portfolio/public/uploads/portflio/17212989370.gif',
    categories: ['Landing page'],
    links: [
      { label: 'View Website', url: 'https://moneytos.com/' },
    ],
  },
  {
    id: 34, title: 'Kojo Dating App - Landing Page',
    description: 'Sleek, mobile-first landing page for the Kojo dating app. Designed to drive app downloads with compelling hero visuals, feature highlights, and direct links to the Play Store.',
    image: 'https://work.mobidudes.in/KK/portfolio/public/uploads/portflio/17212996450.gif',
    categories: ['Landing page'],
    links: [
      { label: 'View Website', url: 'https://kojo.fun/' },
    ],
  },
  {
    id: 35, title: 'Mowing & Plowing - WooCommerce Store',
    description: 'Full WooCommerce/WordPress build for Mowing & Plowing — an on-demand lawn care and snow removal service. Includes service booking, contractor listings, and a streamlined checkout flow.',
    image: 'https://work.mobidudes.in/KK/portfolio/public/uploads/portflio/17212888890.gif',
    categories: ['WooCommerce/WordPress'],
    links: [
      { label: 'View Website', url: 'https://mowingandplowing.com/' },
    ],
  },
  {
    id: 36, title: 'Hamlet Laundry - WordPress Website',
    description: 'WordPress website for Hamlet Laundry, a London-based on-demand laundry and dry cleaning service. Built with WooCommerce for service bookings and integrated with a custom order management workflow.',
    image: 'https://work.mobidudes.in/KK/portfolio/public/uploads/portflio/17213055600.gif',
    categories: ['WooCommerce/WordPress'],
    links: [
      { label: 'View Website', url: 'https://hamletlaundry.com/' },
    ],
  },
];

const ITEMS_PER_PAGE = 8;
const categories = ['All', 'IOS', 'Android', 'Website', 'Figma Design', 'Landing page', 'WooCommerce/WordPress', 'Salon Booking System'];

function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = activeCategory === 'All'
    ? allProjects
    : allProjects.filter(p => p.categories.includes(activeCategory));

  const totalPages = Math.ceil(filteredProjects.length / ITEMS_PER_PAGE);
  const paginatedProjects = filteredProjects.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setCurrentPage(1);
  };

  const openModal = (project: Project) => {
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = '';
  };

  return (
    <section className="section portfolio-section" id="portfolio">
      <div className="container">
        <div className="section-title">
          <span className="section-subtitle">OUR WORK</span>
          <h2>Featured Projects</h2>
        </div>

        <div className="portfolio-toolbar">
          <div className="portfolio-filters">
            {categories.map(cat => (
              <button key={cat} className={`filter-tab ${activeCategory === cat ? 'active' : ''}`} onClick={() => handleCategoryChange(cat)}>
                {cat}
              </button>
            ))}
          </div>
          <div className="view-toggle">
            <button className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`} onClick={() => setViewMode('grid')} aria-label="Grid view">
              <FiGrid size={18} />
            </button>
            <button className={`view-btn ${viewMode === 'list' ? 'active' : ''}`} onClick={() => setViewMode('list')} aria-label="List view">
              <FiList size={18} />
            </button>
          </div>
        </div>

        <div className={viewMode === 'grid' ? 'portfolio-grid' : 'portfolio-list'}>
          {paginatedProjects.map(project => (
            <div key={project.id} className={`portfolio-card ${viewMode}`} onClick={() => openModal(project)} style={{ cursor: 'pointer' }}>
              <div className="portfolio-image">
                <img src={project.image} alt={project.title} loading="lazy" width={768} height={512} />
              </div>
              <div className="portfolio-content">
                <span className="category-label">{project.categories.join(' · ')}</span>
                <h3>{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                <div className="tech-stack">
                  {project.links.map(l => (
                    <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="tech-tag" onClick={e => e.stopPropagation()}>
                      {l.label} <FiExternalLink size={12} style={{ marginLeft: 4 }} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && <div className="no-projects"><p>No projects found in this category</p></div>}

        {totalPages > 1 && (
          <div className="portfolio-pagination">
            <button className="page-btn" disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)}>← Previous</button>
            {Array.from({ length: totalPages }, (_, i) => (
              <button key={i + 1} className={`page-btn ${currentPage === i + 1 ? 'active' : ''}`} onClick={() => setCurrentPage(i + 1)}>
                {i + 1}
              </button>
            ))}
            <button className="page-btn" disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)}>Next →</button>
          </div>
        )}
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="portfolio-modal-overlay" onClick={closeModal}>
          <div className="portfolio-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={closeModal} aria-label="Close modal">
              <FiX size={24} />
            </button>
            <div className="modal-image-slider">
              <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                navigation={{ nextEl: '.modal-swiper-next', prevEl: '.modal-swiper-prev' }}
                pagination={{ clickable: true }}
                autoplay={{ delay: 3500, disableOnInteraction: false }}
                className="modal-swiper"
              >
                <SwiperSlide>
                  <img src={selectedProject.image} alt={selectedProject.title} />
                </SwiperSlide>
              </Swiper>
              <button className="modal-swiper-prev" aria-label="Previous image"><FiChevronLeft size={22} /></button>
              <button className="modal-swiper-next" aria-label="Next image"><FiChevronRight size={22} /></button>
            </div>
            <div className="modal-body">
              <span className="category-label">{selectedProject.categories.join(' · ')}</span>
              <h2>{selectedProject.title}</h2>
              <p className="modal-description">{selectedProject.description}</p>
              <div className="modal-tech-section">
                <h4>Available On</h4>
                <div className="tech-stack">
                  {selectedProject.links.map(l => (
                    <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="tech-tag">
                      {l.label} <FiExternalLink size={12} style={{ marginLeft: 4 }} />
                    </a>
                  ))}
                </div>
              </div>
              <div className="modal-actions">
                <a href="#contact" className="btn btn-primary" onClick={closeModal}>Discuss This Project</a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Portfolio;
