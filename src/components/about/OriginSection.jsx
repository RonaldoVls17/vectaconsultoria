import React from 'react';
import { motion } from 'framer-motion';
import { VectaChevrons } from '../vecta/VectaLogo';

export default function OriginSection() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-vecta-dark mb-12 text-center"
        >
          A origem do nome
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-vecta-text text-base md:text-lg leading-relaxed">
              <strong className="text-vecta-dark">VECTA</strong> vem do latim <em>vector</em> — aquilo que tem magnitude, direção e sentido. Assim como um vetor aponta para algum lugar com força definida, a VECTA existe para dar direção e força às operações dos nossos clientes.
            </p>
            <p className="text-vecta-text text-base md:text-lg leading-relaxed">
              Não somos implementadores de tecnologia — somos o vetor que conecta sistemas, elimina gargalos e aponta para onde a eficiência realmente está.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center"
          >
            <VectaChevrons variant="full" size={120} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}