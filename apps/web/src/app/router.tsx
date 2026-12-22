import { lazy } from 'react'
import { createBrowserRouter } from 'react-router'
import ErrorBoundary from '../components/ErrorBoundary'
import AppLayout from './layout/AppLayout'

const Home = lazy(() => import('../features/home/HomePage'))
const About = lazy(() => import('../features/about/AboutPage'))
const Experience = lazy(() => import('../features/experience/ExperiencePage'))
const ExperienceDetail = lazy(
  () => import('../features/experience/ExperienceDetailPage'),
)
const Projects = lazy(() => import('../features/projects/ProjectsPage'))
// ProjectDetail removed — dedicated pages are used instead
const DuartekProject = lazy(
  () => import('../features/projects/DuartekProjectPage'),
)
const HomeAssistantProject = lazy(
  () => import('../features/projects/HomeAssistantProjectPage'),
)
const PersonalWebsiteProject = lazy(
  () => import('../features/projects/PersonalWebsiteProjectPage'),
)
const OurivesariaRinchoaProject = lazy(
  () => import('../features/projects/OurivesariaRinchoaProjectPage'),
)
const AiChatApiProject = lazy(
  () => import('../features/projects/AiChatApiProjectPage'),
)
const CasasIluminadasProject = lazy(
  () => import('../features/projects/CasasIluminadasProjectPage'),
)
const OffWorkProject = lazy(
  () => import('../features/projects/OffWorkProjectPage'),
)
const FinplanProject = lazy(
  () => import('../features/projects/FinplanProjectPage'),
)
const ProdMonitorProject = lazy(
  () => import('../features/projects/ProdMonitorProjectPage'),
)
const Education = lazy(() => import('../features/education/EducationPage'))
const Conferences = lazy(
  () => import('../features/conferences/ConferencesPage'),
)
const Skills = lazy(() => import('../features/skills/SkillsPage'))
// Blog routes removed (no blog posts)
const Contact = lazy(() => import('../features/contact/ContactPage'))
const CV = lazy(() => import('../features/cv/CVPage'))
const NewGuid = lazy(() => import('../features/newguid/NewGuidPage'))
const Terminal = lazy(() => import('../features/terminal/TerminalPage'))

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    errorElement: <ErrorBoundary />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'experience', element: <Experience /> },
      { path: 'experience/:id', element: <ExperienceDetail /> },
      { path: 'projects', element: <Projects /> },
      { path: 'projects/duartek', element: <DuartekProject /> },
      {
        path: 'projects/personal-website',
        element: <PersonalWebsiteProject />,
      },
      {
        path: 'projects/ourivesaria-rinchoa',
        element: <OurivesariaRinchoaProject />,
      },
      { path: 'projects/home-assistant', element: <HomeAssistantProject /> },
      { path: 'projects/ai-chat-api', element: <AiChatApiProject /> },
      {
        path: 'projects/casas-iluminadas',
        element: <CasasIluminadasProject />,
      },
      { path: 'projects/off-work', element: <OffWorkProject /> },
      { path: 'projects/finplan', element: <FinplanProject /> },
      { path: 'projects/prod-monitor', element: <ProdMonitorProject /> },
      { path: 'education', element: <Education /> },
      { path: 'conferences', element: <Conferences /> },
      { path: 'skills', element: <Skills /> },
      { path: 'contact', element: <Contact /> },
      { path: 'cv', element: <CV /> },
      { path: 'newguid', element: <NewGuid /> },
      { path: 'terminal', element: <Terminal /> },
    ],
  },
])
