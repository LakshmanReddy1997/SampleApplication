// // src/routes/AppRoutes.jsx
// import { lazy, Suspense } from 'react';
// import { Routes, Route } from 'react-router-dom';
// import MainLayout from '../layouts/MainLayout';
// import ProtectedRoute from './ProtectedRoute';


// const Login = lazy(() => import('../views/Login'));
// const ProtectedPage = lazy(() => import('../views/ProtectedPage'));

// const Home = lazy(() => import('../views/Home'));
// const About = lazy(() => import('../views/About'));
// const Services = lazy(() => import('../views/Services'))
// const Contact = lazy(() => import('../views/Contact'))





// const AppRoutes = () => (

//     <Suspense fallback={<div>Loading...</div>}>
//         <Routes>
//             <Route path="/login" element={<Login />} />
//             <Route path="/" element={<MainLayout />}>
//                 <Route index element={<Home />} />
//                 <Route path="about" element={<About />} />
//                 <Route path='services' element={<Services />} />
//                 <Route path='contact' element={<Contact />} />


//                 <Route
//                     path="protected"
//                     element={
//                         <ProtectedRoute>
//                             <ProtectedPage />
//                         </ProtectedRoute>
//                     }
//                 />

//             </Route>
//         </Routes>
//     </Suspense>
// );

// export default AppRoutes;



import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import MainLayout from '../layouts/MainLayout';

const Home = lazy(() => import('../views/Home'));
const About = lazy(() => import('../views/About'));
const Services = lazy(() => import('../views/Services'))
const Contact = lazy(() => import('../views/Contact'))
const Login = lazy(() => import('../views/Login'));
const ProtectedPage = lazy(() => import('../views/ProtectedPage'));

const AppRoutes = () => (
    <Suspense fallback={<div>Loading...</div>}>
        <Routes>
            <Route path="/login" element={<Login />} />

            {/* Wrap the entire layout in ProtectedRoute */}
            <Route
                path="/"
                element={
                    <ProtectedRoute>
                        <MainLayout />
                    </ProtectedRoute>
                }
            >
                <Route index element={<Home />} />
                <Route path="about" element={<About />} />
                <Route path="protected" element={<ProtectedPage />} />
                <Route path='services' element={<Services />} />
                <Route path='contact' element={<Contact />} />
            </Route>
        </Routes>
    </Suspense>
);

export default AppRoutes;

