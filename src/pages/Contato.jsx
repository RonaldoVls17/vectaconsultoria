import React from 'react';
import { motion } from 'framer-motion';
import ContactHero from '../components/contact/ContactHero';
import ContactForm from '../components/contact/ContactForm';
import ContactInfo from '../components/contact/ContactInfo';

export default function Contato() {
  return (
    <>
      <ContactHero />
      <section className="py-12 md:py-20 bg-vecta-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-3 bg-white rounded-xl shadow-sm border border-vecta-border p-6 md:p-8"
            >
              <ContactForm />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-2"
            >
              <ContactInfo />
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}