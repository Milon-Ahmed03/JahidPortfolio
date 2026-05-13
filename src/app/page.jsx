import React from 'react';
import BannerPage from './Banner/page';
import AboutPage from './About/page';
import Portfolio from './Portfolio/page'
import ServicePage from './Service/page';
import TestimonialPage from './ClientsSay/page';
import GetInTouchPage from './GetInTouch/page';
import FAQPage from './FAQ/page';

const page = () => {
  return (
    <div>
      <BannerPage />
      <AboutPage />
      <Portfolio />
      <ServicePage />
      <TestimonialPage />
      <GetInTouchPage />
      <FAQPage />
    </div>
  );
};

export default page;