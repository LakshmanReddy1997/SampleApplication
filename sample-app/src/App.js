// // import logo from './logo.svg';
// import './App.css';
// import { Suspense } from 'react';
// import Loader from './layouts/loader/Loader';

// function App() {
//   return (
//     <>
//       APP
//       <Suspense fallback={<Loader />}>

//       </Suspense>
//     </>
//   );
// }

// export default App;



// src/App.jsx
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import { AuthProvider } from './context/AuthContext';

function App() {


  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
