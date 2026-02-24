import "./App.css";
import Header from "./Header/Header";
import { Routes, Route } from "react-router-dom";
import Dashboard from "./Dashboard/Dashboard";
import Reviews from "./Reviews/Reviews";
import AboutMe from "./AboutMe/AboutMe";
import AboutUs from "./AboutUs/AboutUs";
import MyStory from "./AboutMe/MyStory";
import Hobbies from "./AboutMe/Hobbies";
import Contact from "./AboutMe/Contact";
import SiteHistory from "./AboutUs/SiteHistory";
import SiteMission from "./AboutUs/SiteMission";
import Review from "./Review/Review";
import PageNotFound from "./PageNotFound/PageNotFound";
import { useState, useEffect } from "react";

function App() {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    fetch('https://emoji-critic.es.tripleten-services.com/v1/reviews')
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        console.log(data);
        setReviews(data);
      })
      .catch(console.error);
  }, []);

  return (
    <div className="App">
      <Header />
      <Routes>
        <Route path="*" element={<PageNotFound />} />
        <Route path="/" element={<Dashboard />} />
        <Route path="/reviews" element={<Reviews reviews={reviews} />} />
        <Route path="/reviews/:reviewId" element={<Review reviews={reviews} />} />
        <Route path="/about-me" element={<AboutMe />} >
          <Route path="my-story" element={<MyStory />} />
          <Route path="hobbies" element={<Hobbies />} />
          <Route path="contact" element={<Contact />} />
        </Route>
        <Route path="/about-us" element={<AboutUs />} >
          <Route path="site-history" element={<SiteHistory />} />
          <Route path="site-mission" element={<SiteMission />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
