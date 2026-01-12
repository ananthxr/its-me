import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import {
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Phone,
  Play,
  Youtube,
} from 'lucide-react'
import Interactive3DBackground from './components/Interactive3DBackground'

const stats = [
  { value: '11+', label: 'AR projects delivered for global clients' },
  { value: '5-star', label: 'Client reviews across freelance platforms' },
  { value: '5th', label: 'Rank out of 8,486 teams in Niral Thiruvizha' },
  { value: '3+', label: 'Years building digital twins and IoT systems' },
]

const services = [
  {
    title: 'Digital Twin MVP',
    description:
      'Interactive twins for facilities, assets, and operations with live data overlays.',
  },
  {
    title: 'AR Experiences',
    description:
      'Guided training, product demos, and immersive marketing for industrial use cases.',
  },
  {
    title: 'IoT Integration',
    description:
      'Edge devices, sensor networks, and real-time dashboards for mission data.',
  },
  {
    title: 'Simulation and Visualization',
    description:
      'Unity-powered 3D simulations for scenario planning and decision support.',
  },
]

const processSteps = [
  {
    title: 'Discovery',
    description:
      'Define the operational goals, systems, and integration requirements.',
  },
  {
    title: 'Prototype',
    description:
      'Build a focused demo with live data hooks and visualization workflows.',
  },
  {
    title: 'Deployment',
    description:
      'Ship the production-ready twin with documentation and training.',
  },
]

const videoHighlights = [
  {
    id: '_B65yD08umo',
    title: 'Digital twin walkthrough',
  },
  {
    id: 'aP1FkBippP4',
    title: 'AR demo prototype',
  },
  {
    id: '3-JfGeMIEvA',
    title: 'Industrial visualization demo',
  },
  {
    id: 'IV7ht-K3mQA',
    title: 'Simulation environment clip',
  },
]

const experiences = [
  {
    role: 'Curiosity Engineer',
    company: 'Curiospark LLC FZ, Dubai, UAE',
    period: 'Feb 2025 - Present',
    details: [
      'Developing digital twins for ALEC building management systems.',
      'Designed an AR treasure hunt application for a community project.',
      'Expanded workflow with AI tooling for simulation and insight.',
    ],
  },
  {
    role: 'Associate Engineer (Wiring Harness Design)',
    company: 'Caterpillar India Pvt Ltd, Chennai, Tamil Nadu',
    period: 'Jan 2024 - Feb 2025',
    details: [
      'Designed wiring harness assemblies for construction machinery.',
      'Executed routing, packing, and flattening for CAT harnesses.',
      'Delivered component assembly documentation and design support.',
    ],
  },
  {
    role: 'Powertrain and Technical Lead',
    company: 'Team Yukta Racing, TCE',
    period: 'Jan 2022 - Jul 2024',
    details: [
      'Led a 30-member team building go-karts and Formula student cars.',
      'Designed and manufactured sprockets, differentials, and drivetrains.',
      'Supported evaluation and testing for race-ready powertrains.',
    ],
  },
  {
    role: 'Freelance Digital Twin and AR Developer',
    company: 'Upwork and Fiverr',
    period: 'Jan 2022 - Present',
    details: [
      'Delivered digital twins and AR solutions for corporate clients.',
      'Built embedded systems with ESP32, Arduino, and Raspberry Pi 5.',
      'Implemented OPC UA integration with legacy industrial equipment.',
    ],
  },
]

const projects = [
  {
    title: 'Robotica SLR, Italy',
    summary:
      'Real-time warehouse digital twin tracking cable reels, forklifts, and facility layout.',
  },
  {
    title: 'Carbon Games, Spain',
    summary:
      'Operational digital twin for a floating solar farm with live analytics (NDA).',
  },
  {
    title: 'Construction Fleet Management',
    summary:
      'Telemetry-driven excavator monitoring system with operational analytics.',
  },
  {
    title: 'Balfour Beatty, UK',
    summary:
      'Data container digital twin for construction logistics optimization (ongoing).',
  },
  {
    title: 'Atlantis, Saudi Arabia',
    summary:
      'MVP digital twin for oil refinery operations and process optimization.',
  },
]

const skillGroups = [
  {
    title: 'Digital Twin and AR',
    skills: ['Unity', 'Blender', '3D visualization', 'Simulation', 'AR apps'],
  },
  {
    title: 'Embedded and IoT',
    skills: ['ESP32', 'ESP8266', 'Arduino', 'Raspberry Pi 5', 'Sensor networks'],
  },
  {
    title: 'Industrial Automation',
    skills: ['OPC UA', 'PLC Siemens S7-1200', 'SCADA', 'PROFINET (basic)'],
  },
  {
    title: 'Mechanical and CAD',
    skills: ['SolidWorks', 'Creo', 'Fusion 360', 'CNC G-code (basic)'],
  },
  {
    title: 'Software Stack',
    skills: ['C', 'C++', 'MATLAB/Simulink', 'RoboDK', 'Git'],
  },
]

const awards = [
  'Ranked 5th out of 8,486 teams in Niral Thiruvizha 1.0 (INR 110,000 prize).',
  'Invited as chief guest to speak on digital twin development to 200+ students.',
  'All India Ranking 7 in Dynamics Event, Indian Karting Championship Season 5.',
  'Young Talent Award, NASA Space Apps Challenge.',
  'Formula Bharat 2024 participant at Kari Motor Speedway.',
]

const testimonials = [
  {
    quote:
      'Great AR collaboration with clear communication, patience, and a final result that exceeded expectations.',
    name: 'mirmiryaya',
    region: 'Malaysia',
  },
  {
    quote:
      'Detail-focused, proactive, and always keeps clients updated on progress. A solid partnership.',
    name: 'johndenllepahan',
    region: 'Philippines',
  },
  {
    quote:
      'Exceptional professionalism in game development with strong Unity and 3D knowledge.',
    name: 'anooprayavarapu',
    region: 'Saudi Arabia',
  },
  {
    quote:
      'Responsive and cooperative on a conservation game project, handled every revision with care.',
    name: 'laibah_____',
    region: 'Pakistan',
  },
]

const reviewImages = [
  { src: '/reviews/review-1.png', alt: 'Client review screenshot 1' },
  { src: '/reviews/review-2.png', alt: 'Client review screenshot 2' },
  { src: '/reviews/review-3.png', alt: 'Client review screenshot 3' },
  { src: '/reviews/review-4.png', alt: 'Client review screenshot 4' },
  { src: '/reviews/review-5.png', alt: 'Client review screenshot 5' },
]

function App() {
  return (
    <div className="min-h-screen text-foreground">
      <Interactive3DBackground />
      <header className="px-4 pt-6 sm:px-6 md:pt-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-lg font-semibold tracking-tight">
              Ananth Sundarraj
            </span>
            <Badge variant="outline" className="hidden md:flex">
              Digital Twin and AR
            </Badge>
          </div>
          <nav className="hidden items-center gap-6 text-sm md:flex">
            <a
              href="#services"
              className="text-muted-foreground hover:text-foreground"
            >
              Services
            </a>
            <a
              href="#process"
              className="text-muted-foreground hover:text-foreground"
            >
              Process
            </a>
            <a
              href="#reviews"
              className="text-muted-foreground hover:text-foreground"
            >
              Reviews
            </a>
            <a
              href="#contact"
              className="text-muted-foreground hover:text-foreground"
            >
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 sm:pb-24">
        <section className="pt-10 sm:pt-12">
          <div
            className="hero-frame surface reveal rounded-[28px] p-6 sm:p-8 md:rounded-[32px] md:p-12"
            style={{ '--delay': '0ms' }}
          >
            <div className="grid gap-8 md:grid-cols-[1.3fr_0.7fr]">
              <div className="space-y-6">
                <div className="space-y-3">
                  <p className="eyebrow">Curiosity Engineer</p>
                  <h1 className="text-3xl font-semibold sm:text-4xl md:text-6xl">
                    Designing digital twins, AR systems, and industrial IoT
                    experiences.
                  </h1>
                  <p className="max-w-xl text-sm text-muted-foreground sm:text-base md:text-lg">
                    I build high-fidelity digital replicas and immersive
                    augmented reality workflows for industrial teams. My work
                    blends embedded hardware, real-time data, and cinematic
                    3D visualization.
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Available for new client orders on Upwork and Fiverr.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Button asChild className="w-full sm:w-auto">
                    <a href="#contact">
                      Start a project
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="w-full sm:w-auto">
                    <a
                      href="https://www.upwork.com/freelancers/~01cb8d92be5080d706?mp_source=share"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Request Upwork link
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="w-full sm:w-auto">
                    <a
                      href="https://www.fiverr.com/s/7Y8QAbk"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Request Fiverr link
                    </a>
                  </Button>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Button asChild variant="ghost" className="w-full sm:w-auto">
                    <a
                      href="https://youtu.be/8L4MY-P2a8M"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Play className="h-4 w-4" />
                      Watch highlight
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="w-full sm:w-auto">
                    <a
                      href="https://www.youtube.com/@ananthsundarraj924"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Youtube className="h-4 w-4" />
                      YouTube channel
                    </a>
                  </Button>
                </div>
              </div>
              <div className="grid gap-4">
                <div
                  className="glossy-reactor reveal rounded-[28px] p-6"
                  style={{ '--delay': '120ms' }}
                >
                  <div className="gloss-orb orb-one" />
                  <div className="gloss-orb orb-two" />
                  <div className="gloss-orb orb-three" />
                  <div className="gloss-ring" />
                  <div className="relative space-y-4">
                    <p className="eyebrow">Live systems</p>
                    <p className="text-lg font-semibold">
                      Glossy UI for real-time industrial data and immersive
                      control.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="gloss-chip">Realtime</span>
                      <span className="gloss-chip">IoT</span>
                      <span className="gloss-chip">AR</span>
                      <span className="gloss-chip">Unity</span>
                    </div>
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {stats.map((stat, index) => (
                    <div
                      key={stat.label}
                      className="stat-card reveal rounded-2xl"
                      style={{ '--delay': `${(index + 1) * 120}ms` }}
                    >
                      <p className="text-3xl font-semibold">{stat.value}</p>
                      <p className="text-sm text-muted-foreground">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="pt-12 sm:pt-16">
          <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-center">
            <div
              className="video-frame reveal rounded-[28px]"
              style={{ '--delay': '120ms' }}
            >
              <iframe
                className="aspect-video w-full"
                src="https://www.youtube.com/embed/8L4MY-P2a8M"
                title="Ananth Sundarraj highlight reel"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="reveal space-y-4" style={{ '--delay': '240ms' }}>
              <Badge variant="outline">Highlight reel</Badge>
              <h2 className="text-2xl font-semibold sm:text-3xl md:text-4xl">
                Real-time data. Physical systems. Immersive visualization.
              </h2>
              <p className="text-base text-muted-foreground">
                From warehouse management to energy systems, I translate
                complex operational data into clear, interactive 3D scenes. Each
                deployment is engineered for clarity, reliability, and fast
                decision-making.
              </p>
              <Button asChild variant="outline">
                <a
                  href="https://youtu.be/8L4MY-P2a8M"
                  target="_blank"
                  rel="noreferrer"
                >
                  Watch the full highlight
                </a>
              </Button>
            </div>
          </div>
        </section>

        <section className="pt-12 sm:pt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">More demos</p>
              <h2 className="text-2xl font-semibold sm:text-3xl md:text-4xl">
                Additional YouTube highlights
              </h2>
            </div>
            <p className="max-w-xl text-sm text-muted-foreground">
              A quick scan of recent builds and visual tests across industries.
            </p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {videoHighlights.map((video, index) => (
              <a
                key={video.id}
                href={`https://youtu.be/${video.id}`}
                target="_blank"
                rel="noreferrer"
                className="surface motion-card reveal overflow-hidden rounded-2xl"
                style={{ '--delay': `${index * 120}ms` }}
              >
                <div className="relative">
                  <img
                    src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                    alt={video.title}
                    className="video-thumb w-full"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/60 bg-black/60">
                      <Play className="h-5 w-5 text-white" />
                    </div>
                  </div>
                </div>
                <div className="p-4 text-sm text-muted-foreground sm:p-5">
                  {video.title}
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="pt-10 sm:pt-12">
          <div className="marquee surface rounded-full px-4 py-3 sm:px-6">
            <div className="marquee-track">
              <span className="marquee-item">
                Digital Twin / AR Prototypes / IoT Systems / Unity Simulation /
                Industrial Visualization / Live Telemetry /
              </span>
              <span className="marquee-item" aria-hidden="true">
                Digital Twin / AR Prototypes / IoT Systems / Unity Simulation /
                Industrial Visualization / Live Telemetry /
              </span>
            </div>
          </div>
        </section>

        <section id="services" className="pt-14 sm:pt-16 md:pt-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Services</p>
              <h2 className="text-2xl font-semibold sm:text-3xl md:text-4xl">
                Built for client delivery
              </h2>
            </div>
            <p className="max-w-xl text-sm text-muted-foreground">
              Clear scopes, structured delivery, and production-ready assets for
              clients ordering via freelance platforms.
            </p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {services.map((service, index) => (
              <Card
                key={service.title}
                className="surface motion-card reveal"
                style={{ '--delay': `${index * 120}ms` }}
              >
                <CardHeader>
                  <CardTitle>{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  {service.description}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section id="process" className="pt-14 sm:pt-16 md:pt-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Process</p>
              <h2 className="text-2xl font-semibold sm:text-3xl md:text-4xl">
                A clean delivery flow
              </h2>
            </div>
            <p className="max-w-xl text-sm text-muted-foreground">
              Designed for clients who want to place an order quickly and see
              progress transparently.
            </p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {processSteps.map((step, index) => (
              <div
                key={step.title}
                className="flow-card surface motion-card reveal rounded-2xl p-5 sm:p-6"
                style={{ '--delay': `${index * 150}ms` }}
              >
                <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  <span>Step {index + 1}</span>
                  <ArrowRight className="h-3 w-3" />
                </div>
                <h3 className="mt-3 text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="pt-14 sm:pt-16 md:pt-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Client work</p>
              <h2 className="text-2xl font-semibold sm:text-3xl md:text-4xl">
                Selected deployments
              </h2>
            </div>
            <p className="max-w-xl text-sm text-muted-foreground">
              Live systems delivered for logistics, energy, construction, and
              industrial operations.
            </p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {projects.map((project, index) => (
              <Card
                key={project.title}
                className="surface motion-card reveal"
                style={{ '--delay': `${index * 120}ms` }}
              >
                <CardHeader>
                  <CardTitle>{project.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  {project.summary}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section id="reviews" className="pt-14 sm:pt-16 md:pt-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Testimonials</p>
              <h2 className="text-2xl font-semibold sm:text-3xl md:text-4xl">
                Client reviews
              </h2>
            </div>
            <p className="max-w-xl text-sm text-muted-foreground">
              Feedback from international clients across AR, digital twin, and
              game development engagements.
            </p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {testimonials.map((review, index) => (
              <Card
                key={review.name}
                className="surface motion-card reveal"
                style={{ '--delay': `${index * 120}ms` }}
              >
                <CardContent className="space-y-4 p-6">
                  <p className="text-base text-foreground">"{review.quote}"</p>
                  <Separator />
                  <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    {review.name} | {review.region}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {reviewImages.map((review, index) => (
              <div
                key={review.src}
                className="review-frame group reveal rounded-2xl"
                style={{ '--delay': `${index * 120}ms` }}
              >
                <img
                  src={review.src}
                  alt={review.alt}
                  className="w-full transition duration-500 group-hover:scale-[1.02]"
                />
              </div>
            ))}
          </div>
        </section>

        <section id="work" className="pt-14 sm:pt-16 md:pt-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Work</p>
              <h2 className="text-2xl font-semibold sm:text-3xl md:text-4xl">
                Experience
              </h2>
            </div>
            <p className="max-w-xl text-sm text-muted-foreground">
              A blend of industrial engineering, embedded systems, and immersive
              technologies across global teams.
            </p>
          </div>
          <Card className="surface mt-6">
            <CardContent className="p-5 sm:p-6">
              <Accordion type="single" collapsible defaultValue="item-0">
                {experiences.map((role, index) => (
                  <AccordionItem
                    key={role.role}
                    value={`item-${index}`}
                  >
                    <AccordionTrigger>
                      <div>
                        <p className="text-base font-semibold">{role.role}</p>
                        <p className="text-xs text-muted-foreground">
                          {role.company} | {role.period}
                        </p>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="space-y-2 text-sm">
                        {role.details.map((detail) => (
                          <li key={detail}>- {detail}</li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </section>

        <section className="pt-14 sm:pt-16 md:pt-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Capabilities</p>
              <h2 className="text-2xl font-semibold sm:text-3xl md:text-4xl">
                Skills and tools
              </h2>
            </div>
            <p className="max-w-xl text-sm text-muted-foreground">
              A multidisciplinary toolkit spanning embedded hardware, industrial
              automation, and 3D simulation.
            </p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {skillGroups.map((group) => (
              <Card key={group.title} className="surface">
                <CardHeader>
                  <CardTitle>{group.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className="normal-case tracking-[0.12em]"
                    >
                      {skill}
                    </Badge>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="pt-14 sm:pt-16 md:pt-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Recognition</p>
              <h2 className="text-2xl font-semibold sm:text-3xl md:text-4xl">
                Awards and achievements
              </h2>
            </div>
            <p className="max-w-xl text-sm text-muted-foreground">
              Industry awards, podium finishes, and invitations to share
              expertise.
            </p>
          </div>
          <Card className="surface mt-6">
            <CardContent className="p-5 sm:p-6">
              <ul className="space-y-3 text-sm text-muted-foreground">
                {awards.map((award) => (
                  <li key={award}>- {award}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="pt-14 sm:pt-16 md:pt-20">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="surface">
              <CardHeader>
                <CardTitle>Education</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p>
                  Thiagarajar College of Engineering, Madurai (May 2024)
                </p>
                <p>B.E. Mechatronics | CGPA 9.27 / 10</p>
              </CardContent>
            </Card>
            <Card className="surface">
              <CardHeader>
                <CardTitle>Interests</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p>Mechanic: repairing engines and rebuilding scooters.</p>
                <p>Formula 1: an avid follower of the sport and its teams.</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section id="contact" className="pt-14 sm:pt-16 md:pt-20">
          <Card className="surface">
            <CardContent className="grid gap-6 p-6 sm:p-8 md:grid-cols-[1.2fr_0.8fr] md:items-center">
              <div className="space-y-4">
                <Badge variant="outline">Contact</Badge>
                <h2 className="text-2xl font-semibold sm:text-3xl md:text-4xl">
                  Ready to place an order?
                </h2>
                <p className="text-sm text-muted-foreground">
                  Order through your preferred freelance platform or message me
                  directly for a quick scope call. Upwork and Fiverr links are
                  shared on request.
                </p>
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Button asChild className="w-full sm:w-auto">
                    <a href="mailto:ananthxr@gmail.com">Start with email</a>
                  </Button>
                  <Button asChild variant="outline" className="w-full sm:w-auto">
                    <a
                      href="https://www.upwork.com/freelancers/~01cb8d92be5080d706?mp_source=share"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Request Upwork link
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="w-full sm:w-auto">
                    <a
                      href="https://www.fiverr.com/s/7Y8QAbk"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Request Fiverr link
                    </a>
                  </Button>
                </div>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4" />
                  <a href="mailto:ananthxr@gmail.com">
                    ananthxr@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4" />
                  <a href="tel:0528726995">0528726995</a>
                </div>
                <div className="flex items-center gap-3">
                  <Youtube className="h-4 w-4" />
                  <a
                    href="https://www.youtube.com/@ananthsundarraj924"
                    target="_blank"
                    rel="noreferrer"
                    className="break-all"
                  >
                    youtube.com/@ananthsundarraj924
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Linkedin className="h-4 w-4" />
                  <a
                    href="https://www.linkedin.com/in/ananth-sundarraj-14b550297"
                    target="_blank"
                    rel="noreferrer"
                    className="break-all"
                  >
                    linkedin.com/in/ananth-sundarraj-14b550297
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Github className="h-4 w-4" />
                  <a
                    href="https://github.com/ananthxr"
                    target="_blank"
                    rel="noreferrer"
                    className="break-all"
                  >
                    github.com/ananthxr
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  )
}

export default App
