import React from 'react';
import Header from '../../components/common/Header/Header';
import Banner from '../../components/common/Banner/Banner';
import Faq from '../../components/layout/Faq/Faq';
import Footer from '../../components/common/Footer/Footer';

function FAQ() {
  return (
    <div className="min-h-screen">
      <Header />
      <Banner
        title="Frequently Asked Questions"
        subtitle="Find answers to common questions"
        breadcrumbs={['Home', 'FAQ']}
      />
      <Faq />
      <Footer />
    </div>
  );
}

export default FAQ;
