import { Navigate } from 'react-router-dom';
import AboutPage from '../Pages/AboutPage';
import ContactPage from '../Pages/ContactPage';
import HomePage from '../Pages/HomePage';
import SolutionDetailPage from '../Pages/SolutionDetailPage';
import SolutionsPage from '../Pages/SolutionsPage';
import WorkDetailPage from '../Pages/WorkDetailPage';
import WorkPage from '../Pages/WorkPage';

// Parked: services pages stay in the repo, unused for now.
// import ServicesPage from '../Pages/ServicesPage';
// { path: '/services', element: <ServicesPage /> }

const routes = [
    {
        path: '/',
        element: <HomePage />
    },
    {
        path: '/services',
        element: <Navigate to="/solutions" replace />
    },
    {
        path: '/solutions',
        element: <SolutionsPage />
    },
    {
        path: '/solutions/:slug',
        element: <SolutionDetailPage />
    },
    {
        path: '/about',
        element: <AboutPage />
    },
    {
        path: '/work',
        element: <WorkPage />
    },
    {
        path: '/work/:slug',
        element: <WorkDetailPage />
    },
    {
        path: '/contact',
        element: <ContactPage />
    }
]

export default routes;
