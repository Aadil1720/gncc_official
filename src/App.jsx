// import { useState } from 'react';
// import Header from './components/Header';
// import MobileView from './components/MobileView';
// import Home from './components/Home';
// import AboutUs from './pages/about/About';
// import UpcomingEnvents from './components/UpcomingEnvents';
// import Portfolio from './components/Portfolio';
// import SingleAreaResult from './components/SingleAreaResult';
// import TeamAreaResult from './components/StarPlayers';
// import LatestStats from './components/LatestStats';
// import ResultArea from './components/ResultArea';
// import CountArea from './components/CountArea';
// import ProductArea from './components/ProductArea';
// import Footer from './components/Footer';
// import Sponsors from './components/Sponsors';
// import Testimonials from './components/Testimonials';
// import Blogs from './components/Blogs';
// import Awards from './components/Awards';
// import SponsorsList from './components/SponsorsList';
// import TeamArea from './components/StarPlayers';
// import { Route, Routes,Router, useLocation } from 'react-router-dom';
// import { ToastContainer } from 'react-toastify';
// import FaqsArea from './components/FaqsArea';
// import PageTitle from './components/PageTitle';
// import Facilities from './components/Facilities';
// import MainCoach from './components/MainCoach';
// import PlayersGallery from './components/PlayersGallery';
// import HeroPlayer from './components/HeroPlayer';
// import CoachesHome from './components/CoachesHome';
// import coaches from './coachesData'
// import ContactUs from './components/contactUs';
// import StarPlayers from './components/StarPlayers';
// import Services from './components/Services';
// import NotFoundPage from './components/NotFoundPage'; // Add this import
// import AOSInitializer from './components/AosInitializer';
// // import CoachingPage from './pages/coaching/Coaching';


// function App() {
  
//   const location = useLocation();

//   return (
//     <>
//     <AOSInitializer/>
//         <Header/>
//         <MobileView/>
//           {/* Only show PageTitle if the current path is not the Home page */}
//            {location.pathname !== "/" && <PageTitle />}
//         <Routes>
//           <Route path="/" element={
//             <>
//               <Home/>
//               <Facilities/>
//               <Services/>
//               <CountArea/> 
//               <MainCoach/>
//               {/* <HeroPlayer/> */}
//               {/* <CoachesHome /> */}
//               <Awards/>
//               {/* <UpcomingEnvents/>  */}
//                <Portfolio/>
//                {/* <SingleAreaResult/> */}
//                <StarPlayers/>
              
//                {/* <LatestStats/>  */}
//                <ResultArea/>
//                {/* <ProductArea/> */}
              
//                {/* <Blogs/> */}
//                <Testimonials/> 
//                 {/* <Sponsors/> */}
              
//                 <FaqsArea/>
//             </>
//           } />
         
//            <Route path="/about-us" element={ <AboutUs/>}/>
//            <Route path="/testimonial" element={<Testimonials/>}/>
//            <Route path="/faqs" element={<FaqsArea/>}/>
//            <Route path="/gallery" element={ <PlayersGallery/>}/> 
//             <Route path="/contact" element={<ContactUs/>}/>
//             {/* <Route path="/coaching" element={<CoachingPage/>}/> */}
            
//             {/* Add the 404 route - this should be the last route */}
//             <Route path="*" element={<NotFoundPage />}/>
//         </Routes>
//         <Footer/>
   

//       {/* ==================== Upcoming Events Area (Start) ==================== */}
//        {/* <UpcomingEnvents/> */}
//       {/* ==================== Upcoming Events Area (End) ==================== */}
//       {/* ==================== Portfolio Area (Start) ==================== */}
//         {/* <Portfolio/> */}
//       {/* ==================== Portfolio Area (End) ==================== */}

//       {/* ==================== Single Result Area (Start) ==================== */}
//         {/* <SingleAreaResult/> */}
//       {/* ==================== Single Result Area (End) ==================== */}
//       {/* ==================== Team Area (Start) ==================== */}
//          {/* <TeamAreaResult/> */}
//       {/* ==================== Team Area (End) ==================== */}
//       {/* ==================== Latest Stats Area (Start) ==================== */}
//          {/* <LatestStats/> */}
//       {/* ==================== Latest Stats Area (End) ==================== */}

//       {/* ==================== Results Area (Start) ==================== */}
//       {/* <ResultArea/> */}
//       {/* ==================== Results Area (End) ==================== */}
//       {/* ========== Count Area (Start) ========== */}
//          {/* <CountArea/> */}
//       {/* ========== Count Area (End) ========== */}
//       {/* ==================== Products Area (Start) ==================== */}
//       {/* <ProductArea/> */}
//       {/* ==================== Products Area (End) ==================== */}
//       {/* ==================== Awards Area (Start) ==================== */}
//           {/* <Awards/> */}
//       {/* ==================== Awards Area (End) ==================== */}
//       {/* ==================== Blogs Area (Start) ==================== */}
//         {/* <Blogs/> */}
//       {/* ==================== Blogs Area (End) ==================== */}
//       {/* ==================== Testimonials Area (Start) ==================== */}
//          {/* <Testimonials/> */}
//       {/* ==================== Testimonials Area (End) ==================== */}
//       {/* ==================== Sponsors Area (Start) ==================== */}
//           {/* <Sponsors/> */}
//       {/* ==================== Sponsors Area (End) ====================

//       {/* ==================== Footer Area (Start) ==================== */}
      
//       {/* ==================== Footer Area (End) ==================== */}


//     </>
//   );
// }


// export default App;

import React, { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import Header from './components/Header';
import MobileView from './components/MobileView';
import Home from './components/Home';
import AboutUs from './pages/about/About';
import Portfolio from './components/Portfolio';
import Footer from './components/Footer';
import Testimonials from './components/Testimonials';
import FaqsArea from './components/FaqsArea';
import PageTitle from './components/PageTitle';
import Facilities from './components/Facilities';
import MainCoach from './components/MainCoach';
import PlayersGallery from './components/PlayersGallery';
import ContactUs from './components/contactUs';
import StarPlayers from './components/StarPlayers';
import Services from './components/Services';
import Awards from './components/Awards';
import CountArea from './components/CountArea';
import ResultArea from './components/ResultArea';
import NotFoundPage from './components/NotFoundPage';
import AOSInitializer from './components/AosInitializer';
import ServiceDetails from './components/ServiceDetails';

function App() {
  const location = useLocation();

  useEffect(() => {
    // Refresh AOS when route changes
    if (typeof window !== 'undefined' && window.AOS) {
      setTimeout(() => {
        window.AOS.refresh();
      }, 500);
    }
  }, [location.pathname]);

  return (
    <>
    <div data-aos="fade-up" data-aos-delay="100">
  <h2>Test AOS Animation</h2>
  <p>This should fade up when scrolling</p>
</div>
      <AOSInitializer />
      <Header />
      <MobileView />
      
      {/* Only show PageTitle if the current path is not the Home page */}
      {location.pathname !== "/" && <PageTitle />}
      
      <Routes>
        <Route path="/" element={
          <>
            <Home data-aos="fade-in" />
            <Facilities data-aos="fade-up" data-aos-delay="100" />
            <Services data-aos="fade-up" data-aos-delay="150" />
            <CountArea data-aos="fade-up" data-aos-delay="200" />
            <MainCoach data-aos="fade-up" data-aos-delay="250" />
            <Awards data-aos="fade-up" data-aos-delay="300" />
            <Portfolio data-aos="fade-up" data-aos-delay="350" />
            <StarPlayers data-aos="fade-up" data-aos-delay="400" />
            <ResultArea data-aos="fade-up" data-aos-delay="450" />
            <Testimonials data-aos="fade-up" data-aos-delay="500" />
            <FaqsArea data-aos="fade-up" data-aos-delay="550" />
          </>
        } />
        
        <Route path="/about-us" element={<AboutUs data-aos="fade-in" />} />
        <Route path="/testimonial" element={<Testimonials data-aos="fade-in" />} />
        <Route path="/faqs" element={<FaqsArea data-aos="fade-in" />} />
        <Route path="/gallery" element={<PlayersGallery data-aos="fade-in" />} />
        <Route path="/contact" element={<ContactUs data-aos="fade-in" />} />
       {/* <Route path="/services/:serviceId" element={<ServiceDetails />} />  */}
        
        {/* Add the 404 route - this should be the last route */}
        <Route path="*" element={<NotFoundPage data-aos="fade-in" />} />
      </Routes>
      
      <Footer data-aos="fade-up" />
      <ToastContainer />
    </>
  );
}

export default App;