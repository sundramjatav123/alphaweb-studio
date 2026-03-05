"use client";

import { motion } from "framer-motion";

export default function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "$2,999",
      description: "Perfect for small businesses and startups",
      features: [
        "5-page responsive website",
        "Modern UI/UX design",
        "Mobile optimization",
        "Basic SEO setup",
        "Contact form integration",
        "1 month support",
      ],
      popular: false,
    },
    {
      name: "Professional",
      price: "$7,999",
      description: "Ideal for growing businesses",
      features: [
        "Custom web application",
        "Full-stack development",
        "Database integration",
        "REST API development",
        "Advanced SEO optimization",
        "3 months support",
        "Performance optimization",
      ],
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For large-scale applications",
      features: [
        "Unlimited pages/features",
        "Scalable architecture",
        "Cloud infrastructure setup",
        "Advanced security",
        "Third-party integrations",
        "12 months support",
        "Dedicated team",
        "Priority support",
      ],
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            Pricing <span className="gradient-text">Plans</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Choose the perfect plan for your project
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className={`glass-effect dark:glass-effect glass-light p-8 rounded-2xl transition-all duration-300 ${
                plan.popular ? "ring-2 ring-purple-500 shadow-2xl" : ""
              }`}
            >
              {plan.popular && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="gradient-bg text-white text-sm font-semibold px-4 py-1 rounded-full inline-block mb-4"
                >
                  Most Popular
                </motion.div>
              )}
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{plan.name}</h3>
              <div className="text-4xl font-bold gradient-text mb-2">
                {plan.price}
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-6">{plan.description}</p>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-start"
                  >
                    <svg
                      className="w-5 h-5 text-green-500 mr-2 mt-1 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                  </motion.li>
                ))}
              </ul>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-3 gradient-bg text-white rounded-lg font-semibold hover:opacity-90 transition-opacity"
              >
                Get Started
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
