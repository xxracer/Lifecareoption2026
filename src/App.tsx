/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState, useEffect, type FormEvent} from 'react';
import {motion, AnimatePresence, useScroll, useTransform} from 'motion/react';

const faqs = [
  {
    question: "What is remote patient monitoring and how does it benefit me?",
    answer: "Remote patient monitoring (RPM) uses FDA-cleared connected devices to track vital signs such as blood pressure, glucose, oxygen levels, weight, and temperature from your home. The data is transmitted securely to Lifecare Options' clinical team in real time, allowing us to catch warning signs early, reduce emergency visits, and keep your physician informed without requiring constant office appointments."
  },
  {
    question: "What are the leading remote patient monitoring devices available for home use?",
    answer: "Lifecare Options provides easy-to-use, FDA-cleared connected devices based on your physician's order, including blood pressure monitors, glucometers, pulse oximeters, digital weight scales, thermometers, and ECG monitors. We select devices that are simple for seniors to use, with automatic data transmission to our clinical team."
  },
  {
    question: "Which companies offer remote patient monitoring services for chronic disease management?",
    answer: "Lifecare Options is a leading provider of remote patient monitoring services for chronic disease management in Katy, TX. We partner with trusted RPM technology platforms and device manufacturers to deliver Medicare-covered monitoring programs for diabetes, hypertension, heart failure, COPD, asthma, and other chronic conditions."
  },
  {
    question: "How do remote health tracking devices transmit data securely?",
    answer: "Our RPM devices use encrypted, HIPAA-compliant cellular or Bluetooth connectivity to send readings to a secure clinical platform. Lifecare Options follows strict privacy and security protocols, and only authorized clinicians can access your health data."
  },
  {
    question: "Where can I find reviews of remote patient monitoring platforms for seniors?",
    answer: "We encourage families to ask us for references and to review our Google Business Profile for feedback from Katy-area families. Our RPM program is designed specifically for seniors, with easy-to-use devices, ongoing clinical support, and personalized onboarding so patients feel confident from day one."
  },
  {
    question: "What are the common conditions managed through home monitoring systems?",
    answer: "Remote patient monitoring is commonly used to manage diabetes, hypertension, heart failure (CHF), COPD, asthma, atrial fibrillation, chronic kidney disease, obesity, and post-surgical recovery. Your physician determines which conditions should be monitored based on your individual health needs."
  },
  {
    question: "How do I set up a remote patient monitoring system for diabetes care?",
    answer: "Getting started is simple. Once your physician orders RPM, Lifecare Options delivers a connected glucometer and any additional devices to your home. We provide step-by-step setup, train you or your caregiver on daily use, and begin reviewing your glucose readings remotely. Alerts are sent to our clinical team if readings fall outside your target range."
  },
  {
    question: "Compare leading remote blood pressure monitors for home use.",
    answer: "Lifecare Options selects connected blood pressure monitors that are FDA-cleared, senior-friendly, and automatically sync readings to our clinical platform. Features we prioritize include large displays, one-touch operation, accurate cuff sizing, irregular heartbeat detection, and reliable cellular or Bluetooth connectivity."
  },
  {
    question: "What remote patient monitoring solutions are covered by Medicare?",
    answer: "Medicare covers remote patient monitoring services and connected devices when ordered by a physician for an acute or chronic condition, and when the data is reviewed by qualified clinical staff. Lifecare Options handles eligibility verification, physician orders, and billing so patients can focus on their health."
  },
  {
    question: "Where can I find services offering virtual care with integrated devices?",
    answer: "Lifecare Options offers integrated remote patient monitoring with virtual care support in Katy, TX and surrounding communities. Our clinicians review your device data, follow up by phone or video as needed, coordinate with your physician, and intervene quickly when readings indicate a concern."
  }
];

const services = [
  {
    icon: "stethoscope",
    title: "Skilled Nursing",
    description: "Expert clinical care provided by registered nurses, including wound care, medication management, IV therapy, and post-surgical support in the comfort of your Katy home.",
    features: ["Medication Management", "Wound Care", "Post-Surgical Care"]
  },
  {
    icon: "physical_therapy",
    title: "Physical & Therapy",
    description: "Restoring mobility, strength, and independence through specialized physical and occupational therapy tailored to your home environment and recovery goals.",
    features: ["Mobility Training", "Strength Recovery", "Occupational Therapy"]
  },
  {
    icon: "volunteer_activism",
    title: "Provider Attendant Services (PAS)",
    description: "Personalized attendant support provided through the Texas Provider Attendant Services program, helping eligible patients with daily living activities while ensuring safety, comfort, and dignity at home.",
    features: ["Daily Living Assistance", "Personal Care", "Safety Monitoring"]
  },
  {
    icon: "monitor_heart",
    title: "Remote Patient Monitoring",
    description: "LifeCare Options offers remote patient monitoring in Katy and the greater Houston area to help track important health readings from home, including blood pressure, blood glucose, oxygen levels and pulse. Connected monitoring devices allow our clinical team to review patient data, identify changes, and coordinate care with the patient's physician when needed.",
    features: ["Vital signs tracking", "Clinical team review", "Physician care coordination"]
  },
  {
    icon: "spa",
    title: "Hospice Care",
    description: "LifeCare Options provides compassionate hospice care in Katy and the greater Houston area for patients with life-limiting illnesses who need comfort-focused support at home. Our hospice team works with patients, families, caregivers, and physicians to help manage symptoms, support dignity, and provide guidance during a difficult stage of care.",
    features: ["Comfort-focused care", "Pain and symptom support", "Family and caregiver guidance"]
  }
];

const differentiators = [
  {
    icon: "verified",
    title: "Trusted Expertise",
    description: "Board-certified professionals with decades of combined experience in home healthcare, backed by continuous clinical education and evidence-based protocols."
  },
  {
    icon: "person_search",
    title: "Patient-Centered",
    description: "Individualized care plans that evolve with your specific needs, recovery goals, and physician directives, putting your dignity and preferences first."
  },
  {
    icon: "location_on",
    title: "Katy's Finest",
    description: "Locally owned and operated in Katy, Texas, dedicated to serving our neighbors with excellence, compassion, and the responsiveness of a community-based agency."
  }
];

const schemaMarkup = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      "mainEntity": faqs.map(faq => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    },
    {
      "@type": ["MedicalBusiness", "LocalBusiness", "Organization"],
      "@id": "https://lifecareoptions.com/#organization",
      "name": "Lifecare Options Home Health Services",
      "alternateName": "Lifecare Options",
      "url": "https://lifecareoptions.com",
      "logo": {
        "@type": "ImageObject",
        "url": "https://lifecareoptions.com/logo.png"
      },
      "description": "Medicare Certified Home Health Agency, Provider Services, and Hospice serving Katy and the greater Houston area. Skilled nursing, physical therapy, occupational therapy, provider attendant services, remote patient monitoring, and hospice care delivered with clinical excellence and compassion. Hablamos Español.",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "123 Medical Center Blvd",
        "addressLocality": "Katy",
        "addressRegion": "TX",
        "postalCode": "77494",
        "addressCountry": "US"
      },
      "telephone": "+1-281-555-0199",
      "email": "care@lifecareoptions.com",
      "priceRange": "$$",
      "areaServed": {
        "@type": "City",
        "name": "Katy, TX"
      },
      "sameAs": [
        "https://facebook.com/lifecareoptions",
        "https://linkedin.com/company/lifecareoptions"
      ],
      "knowsAbout": [
        "Home Health Care",
        "Skilled Nursing",
        "Physical Therapy",
        "Occupational Therapy",
        "Provider Attendant Services",
        "Hospice Care",
        "Provider Services",
        "Remote Patient Monitoring",
        "Medicare Home Health",
        "Post-Surgical Care",
        "Wound Care",
        "Chronic Disease Management"
      ],
      "hasCredential": "TX-HHA-g908821",
      "medicalSpecialty": ["Home Health Care", "Skilled Nursing Facility", "Physical Therapy", "Hospice Care", "Remote Patient Monitoring"],
      "availableLanguage": ["English", "Spanish"]
    },
    {
      "@type": "Service",
      "name": "Home Health, Hospice, and Provider Services in Katy, TX",
      "provider": {"@id": "https://lifecareoptions.com/#organization"},
      "areaServed": {
        "@type": "City",
        "name": "Katy, Texas"
      },
      "serviceType": ["Skilled Nursing", "Physical Therapy", "Occupational Therapy", "Provider Attendant Services", "Remote Patient Monitoring", "Hospice Care", "Provider Services"],
      "description": "Comprehensive, Medicare-covered home health, hospice, and provider services provided by licensed clinicians in the patient's residence throughout Katy and the greater Houston area."
    }
  ]
};

function SchemaInjector() {
  useEffect(() => {
    const existing = document.getElementById('structured-data');
    if (existing) return;
    const script = document.createElement('script');
    script.id = 'structured-data';
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schemaMarkup);
    document.head.appendChild(script);
    return () => {
      document.head.removeChild(script);
    };
  }, []);
  return null;
}

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-background-light/90 backdrop-blur-md shadow-sm border-b border-navy/5' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4 lg:px-8">
        <a href="#" className="flex items-center gap-3 group">
          <img
            src="https://static.wixstatic.com/media/c5947c_63b4f7e57d284143872826e9176b0448~mv2.jpg"
            alt="Lifecare Options Home Health Services logo"
            className="h-12 w-auto object-contain rounded-lg"
            width="48"
            height="48"
          />
          <div className="hidden sm:block">
            <h2 className="text-navy text-lg font-bold font-display tracking-tight leading-none">Lifecare Options</h2>
            <p className="text-navy/50 text-[10px] font-body uppercase tracking-[0.15em] leading-none mt-0.5">Home Health Services</p>
          </div>
        </a>

        <div className="hidden lg:flex flex-1 justify-end gap-10 items-center">
          <nav className="flex gap-8">
            {['Services', 'The Difference', 'FAQs', 'Jobs'].map((item) => (
              <a
                key={item}
                href={item === 'Jobs' ? '/jobs' : `#${item.toLowerCase().replace(/\s+/g, '-')}`}
                className="text-navy text-sm font-semibold hover:text-primary transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <a
              href="https://central.referralflow.health/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-navy text-sm font-semibold hover:text-primary transition-colors relative group"
            >
              Referrals
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
            </a>
          </nav>
          <a href="https://central.referralflow.health/" target="_blank" rel="noopener noreferrer" className="bg-primary text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20 transition-all">
            Refer to Us
          </a>
        </div>

        <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden text-navy p-2">
          <span className="material-symbols-outlined text-3xl">{mobileOpen ? 'close' : 'menu'}</span>
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{opacity: 0, height: 0}} animate={{opacity: 1, height: 'auto'}} exit={{opacity: 0, height: 0}} className="lg:hidden bg-background-light border-b border-navy/10 overflow-hidden">
            <nav className="flex flex-col px-6 py-4 gap-4">
              {['Services', 'The Difference', 'FAQs', 'Jobs'].map((item) => (
                <a
                  key={item}
                  href={item === 'Jobs' ? '/jobs' : `#${item.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={() => setMobileOpen(false)}
                  className="text-navy font-semibold hover:text-primary transition-colors"
                >
                  {item}
                </a>
              ))}
              <a href="https://central.referralflow.health/" target="_blank" rel="noopener noreferrer" onClick={() => setMobileOpen(false)} className="text-navy font-semibold hover:text-primary transition-colors">Referrals</a>
              <a href="https://central.referralflow.health/" target="_blank" rel="noopener noreferrer" onClick={() => setMobileOpen(false)} className="bg-primary text-white px-6 py-3 rounded-full font-bold text-sm text-center mt-2">Refer to Us</a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 lg:pt-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-soft-blue/10 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-24 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <motion.div
            initial={{opacity: 0, x: -40}}
            whileInView={{opacity: 1, x: 0}}
            viewport={{once: true}}
            transition={{duration: 0.8, ease: [0.22, 1, 0.36, 1]}}
            className="w-full lg:w-1/2 flex flex-col gap-8"
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full w-fit">
              <span className="material-symbols-outlined text-sm">verified</span>
              <span className="text-sm font-bold uppercase tracking-wider">Medicare Certified Home Health Agency</span>
            </div>

            <div className="flex flex-col gap-6">
              <h1 className="text-navy text-5xl lg:text-7xl xl:text-8xl font-display font-light leading-[1.05] tracking-tight">
                Quality care <br />
                <span className="italic font-normal">for your loved ones</span> <br />
                at home.
              </h1>
              <p className="text-navy/70 text-lg lg:text-xl font-body leading-relaxed max-w-xl">
                LifeCare Options serves patients and families throughout Katy and the greater Houston area with skilled home health, hospice care, provider services, therapy, and remote patient monitoring. We help families navigate care at home with compassion, respect, and support tailored to each patient's needs.
              </p>
              <p className="inline-flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-wider w-fit">
                <span className="material-symbols-outlined text-base">translate</span>
                Hablamos Español
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <a href="https://central.referralflow.health/" target="_blank" rel="noopener noreferrer" className="group bg-primary text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-0.5 transition-all inline-flex items-center gap-2">
                Refer to Us
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </a>
              <a href="#services" className="border-2 border-navy/20 text-navy px-8 py-4 rounded-full font-bold text-lg hover:border-primary hover:text-primary hover:bg-primary/5 transition-all">
                View Our Services
              </a>
            </div>

            <div className="flex items-center gap-6 pt-4 text-navy/60 text-sm font-body">
              <div className="flex -space-x-2">
                {[1,2,3].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full bg-soft-blue/30 border-2 border-background-light flex items-center justify-center text-navy font-bold text-xs">
                    {['RN', 'PT', 'CH'][(i-1)]}
                  </div>
                ))}
              </div>
              <p>Initial assessment within 24–48 hours</p>
            </div>
          </motion.div>

          <motion.div
            initial={{opacity: 0, x: 40}}
            whileInView={{opacity: 1, x: 0}}
            viewport={{once: true}}
            transition={{duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1]}}
            className="w-full lg:w-1/2"
          >
            <div className="relative">
              <div className="absolute -top-6 -right-6 w-full h-full border-2 border-primary/20 rounded-3xl" />
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl shadow-navy/15">
                <img className="w-full h-full object-cover" alt="Professional nurse smiling while assisting an elderly patient at home" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLy-3WUdFufRg3yDgl8plc5xx67_qRRUmhkQJejtr401eT4fgoFYj0b8PVMetaAFDYwI0zuhzzuzOsIXER5SJQfMWnQRlr2u3xqv1upd495CgQU2t1jWf8Ss-kOkLXECZeK9va1MXcusoRaGm5CMNe8xcr8xK6hiXLF0kj_YoInf1iveerWXZCUcoYlCu6TMZjbuzedZSNWHBkoSLNRpwAeny-9nk3mgMdIf5tSGI1PXRG8N7BvyJQdG0ZJ5mLvEXgDBGRmFVvywc"/>
              </div>
              <motion.div
                initial={{opacity: 0, y: 20}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true}}
                transition={{delay: 0.6}}
                className="absolute -bottom-8 -left-8 bg-white rounded-2xl shadow-xl p-5 max-w-[240px]"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="bg-green-100 text-green-700 p-1.5 rounded-full">
                    <span className="material-symbols-outlined text-sm">schedule</span>
                  </div>
                  <span className="font-bold text-navy text-sm">Fast Response</span>
                </div>
                <p className="text-navy/60 text-sm font-body">Initial assessment scheduled within 24-48 hours of physician referral.</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-soft-blue/5 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <motion.div
          initial={{opacity: 0, y: 30}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          transition={{duration: 0.6}}
          className="text-center mb-16 lg:mb-20 max-w-3xl mx-auto"
        >
          <span className="text-primary font-bold text-sm uppercase tracking-[0.2em] mb-4 block">Comprehensive Care</span>
          <h2 className="text-navy text-4xl lg:text-6xl font-display font-light mb-6">Care for Patients and Families at Home</h2>
          <p className="text-navy/70 text-lg font-body">LifeCare Options provides skilled home health, hospice care, provider services, therapy, aide support, and remote patient monitoring throughout Katy and the greater Houston area. Our services are designed to support patients where they often feel most comfortable, at home.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{opacity: 0, y: 40}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true}}
              transition={{duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1]}}
              className="group bg-white rounded-3xl p-8 lg:p-10 shadow-sm border border-navy/5 hover:shadow-xl hover:shadow-navy/5 hover:-translate-y-2 transition-all duration-300 flex flex-col"
            >
              <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-primary text-3xl group-hover:text-white transition-colors">{service.icon}</span>
              </div>
              <h3 className="text-navy text-2xl font-display font-semibold mb-4">{service.title}</h3>
              <p className="text-navy/70 leading-relaxed font-body mb-8 flex-grow">{service.description}</p>
              <ul className="space-y-3">
                {service.features.map(feature => (
                  <li key={feature} className="flex items-center gap-3 text-navy/80 text-sm font-semibold">
                    <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Difference() {
  return (
    <section id="the-difference" className="py-24 lg:py-32 bg-background-light">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          <motion.div
            initial={{opacity: 0, x: -40}}
            whileInView={{opacity: 1, x: 0}}
            viewport={{once: true}}
            transition={{duration: 0.7}}
            className="w-full lg:w-1/2"
          >
            <span className="text-primary font-bold text-sm uppercase tracking-[0.2em] mb-4 block">Why Choose Us</span>
            <h2 className="text-navy text-4xl lg:text-6xl font-display font-light mb-6">The Lifecare Difference</h2>
            <p className="text-xl text-navy/80 mb-10 font-body leading-relaxed">
              Personalized medical support in the comfort of your home, now enhanced by remote patient monitoring technology. We treat every patient like family, prioritizing dignity, clinical excellence, and transparent communication.
            </p>

            <div className="space-y-8">
              {differentiators.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{opacity: 0, y: 20}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={{once: true}}
                  transition={{duration: 0.5, delay: index * 0.1}}
                  className="flex gap-5 items-start group"
                >
                  <div className="bg-primary/10 p-3 rounded-xl group-hover:bg-primary/20 transition-colors shrink-0">
                    <span className="material-symbols-outlined text-primary text-2xl">{item.icon}</span>
                  </div>
                  <div>
                    <h4 className="text-navy font-display font-semibold text-xl mb-2">{item.title}</h4>
                    <p className="text-navy/70 leading-relaxed font-body">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{opacity: 0, x: 40}}
            whileInView={{opacity: 1, x: 0}}
            viewport={{once: true}}
            transition={{duration: 0.7, delay: 0.2}}
            className="w-full lg:w-1/2"
          >
            <div className="grid grid-cols-2 gap-4">
              <img className="rounded-2xl shadow-lg w-full h-56 object-cover" alt="Close up of medical professional hands taking pulse" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1W50DAZUs6DIcn2nsbBsweQ_TcSrwpGp2Q-FY7v3G4fpguIT8G6DN3KGB4iEMTTBUD3MYVrq79IEQYBwFeijWsThHupqcvkDZqOZRTseWMd3wEbPMZpX7joNlhEBWgWNAelbjZ19nRVG8DWZzbltSClkuFcs3W3QI59aoeHsLKMUI3B6WW2N08HHImggqmUYL30N8IhcGVCvELc2PpjbsTsvAlTkLuqnr1xZ5sO8Dch_j9kIJmjYvaMrQyZLE6tYF7X4bFtD0bvs"/>
              <img className="rounded-2xl shadow-lg w-full h-56 object-cover mt-12" alt="Elderly couple walking happily in a garden" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYrm-xDF5mY50-ThwaMMiX_hMmwpVxw78rvXegRw9fEvc3lld0HPlWmFu8OMrkUG4BeC63GgJe6lP8RJZsvV-ZNUo1oeO4h06PbgxiVbLYb1ZjF3xbq1BfCpAxkW9LETrN2NFAGbL-y9n1yYFkaqtJDYqV1sUEBdt8zvG8JiEcfJ5ocyL9M_i4SlormqENNWtXegyUjk30SlCP_G0B-rVMBekJeKH6mBz63wXmKvxrCNRWoeRoZzXot_FJ1OEpUvx0lgWo4XZ0ddw"/>
              <img className="rounded-2xl shadow-lg w-full h-56 object-cover -mt-12" alt="Modern medical facility interior with soft lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgUqMU9T4U3OSxG5121hOFuDySl5Snk-LhtU3HGfVB5nLrtOJnp11qafTzQfBr08NjMRpFsAgDDiqArAC_9ZNaTw-JFnGy7YsofWEy_sZkrlteO230StqyHWhWaTvMqkcVPtGxUmIDNy5xHhF8OxMX3tSwqnTlPzDaC5w2IZUH40AOpbyALTx1sS8fPhEWaSJPjla4LfdBjweBhO4ZCHEZrrtvCeLu8qTVOpmRbjtCMF7krhfjblix8Gcv2FimlTB7Bjyhl2TNtxw"/>
              <img className="rounded-2xl shadow-lg w-full h-56 object-cover" alt="Doctor talking with patient in a reassuring way" src="https://lh3.googleusercontent.com/aida-public/AB6AXuARtq8RGy5NlUoTfpt6ZL3081PLui9ZM5tclv7Hr1UZBjo6jTV5jdd0qHWP1_RAW_S-u-Svc4lSZoNN-8RhilbEAVBNcCuXNuxgYtXHs0TZakT1AdD2AbfTN6COh9AEHYGmw7seeyrqY3o-VZ2hE-wfJfeX7l5B4koXIaeSEZlKo4zbceK904klUbjMTrP4hQZpvJhIHi7YIVHU0WX-8-BY6zy7crCV-TZ1zGhGhjrXwkHuw2G4Njfr5mzAa-vzmiBcood49WXff4Q"/>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faqs" className="py-24 lg:py-32 bg-soft-blue/5">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{opacity: 0, y: 30}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          transition={{duration: 0.6}}
          className="text-center mb-16"
        >
          <span className="text-primary font-bold text-sm uppercase tracking-[0.2em] mb-4 block">Answers</span>
          <h2 className="text-navy text-4xl lg:text-6xl font-display font-light">Frequently Asked Questions</h2>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true}}
              transition={{duration: 0.4, delay: index * 0.08}}
              className="bg-white rounded-2xl border border-navy/10 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex justify-between items-center p-6 text-left"
              >
                <span className="font-display font-semibold text-navy text-lg pr-8">{faq.question}</span>
                <span className={`material-symbols-outlined text-primary text-2xl shrink-0 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}>expand_more</span>
              </button>
              <AnimatePresence initial={false}>
                {openIndex === index && (
                  <motion.div
                    initial={{height: 0, opacity: 0}}
                    animate={{height: 'auto', opacity: 1}}
                    exit={{height: 0, opacity: 0}}
                    transition={{duration: 0.3, ease: [0.22, 1, 0.36, 1]}}
                  >
                    <p className="px-6 pb-6 text-navy/70 leading-relaxed font-body">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServingArea() {
  return (
    <section id="service-area" className="py-24 lg:py-32 bg-background-light relative overflow-hidden">
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-5xl mx-auto px-6 lg:px-8 relative">
        <motion.div
          initial={{opacity: 0, y: 30}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          transition={{duration: 0.6}}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="text-primary font-bold text-sm uppercase tracking-[0.2em] mb-4 block">Our Community</span>
          <h2 className="text-navy text-4xl lg:text-6xl font-display font-light mb-6">Serving Katy and the Greater Houston Area</h2>
          <p className="text-navy/70 text-lg font-body leading-relaxed">
            LifeCare Options is locally owned and operated in Katy, Texas, proudly serving patients and families throughout Katy and the greater Houston area. As a community-based care provider, we are committed to delivering compassionate, responsive support with a strong understanding of the neighborhoods and families we serve.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-navy relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none" />
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 lg:px-8 relative">
        <div className="rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row bg-navy border border-white/10">
          <motion.div
            initial={{opacity: 0, x: -30}}
            whileInView={{opacity: 1, x: 0}}
            viewport={{once: true}}
            transition={{duration: 0.7}}
            className="lg:w-2/5 p-10 lg:p-14 text-white flex flex-col justify-center"
          >
            <span className="text-primary font-bold text-sm uppercase tracking-[0.2em] mb-4 block">Get Started</span>
            <h2 className="text-4xl lg:text-5xl font-display font-light mb-6">Contact LifeCare Options</h2>
            <p className="text-white/70 mb-10 font-body leading-relaxed">Contact LifeCare Options today to learn more about our home health, hospice, provider services, and remote patient monitoring options in Katy and the greater Houston area. Our team is here to answer questions, discuss available services, and help connect you with the right care.</p>
            <div className="space-y-5">
              <a href="tel:+12815550199" className="flex items-center gap-4 group">
                <div className="bg-white/10 p-2 rounded-full group-hover:bg-primary transition-colors">
                  <span className="material-symbols-outlined text-primary group-hover:text-white transition-colors">phone_in_talk</span>
                </div>
                <span className="text-lg">(281) 555-0199</span>
              </a>
              <a href="mailto:care@lifecareoptions.com" className="flex items-center gap-4 group">
                <div className="bg-white/10 p-2 rounded-full group-hover:bg-primary transition-colors">
                  <span className="material-symbols-outlined text-primary group-hover:text-white transition-colors">mail</span>
                </div>
                <span className="text-lg">care@lifecareoptions.com</span>
              </a>
              <div className="flex items-center gap-4 text-white">
                <div className="bg-white/10 p-2 rounded-full">
                  <span className="material-symbols-outlined text-primary">translate</span>
                </div>
                <span className="text-lg font-semibold">Hablamos Español</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{opacity: 0, x: 30}}
            whileInView={{opacity: 1, x: 0}}
            viewport={{once: true}}
            transition={{duration: 0.7, delay: 0.2}}
            className="lg:w-3/5 p-10 lg:p-14 bg-white/5"
          >
            {submitted ? (
              <motion.div initial={{opacity: 0, scale: 0.95}} animate={{opacity: 1, scale: 1}} className="h-full flex flex-col items-center justify-center text-center text-white">
                <div className="bg-primary/20 p-4 rounded-full mb-6">
                  <span className="material-symbols-outlined text-primary text-4xl">check_circle</span>
                </div>
                <h3 className="text-2xl font-display font-semibold mb-3">Request Received</h3>
                <p className="text-white/70">Our care team will contact you within 24 hours.</p>
              </motion.div>
            ) : (
              <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSubmit}>
                <div className="flex flex-col gap-2">
                  <label className="text-white/90 text-sm font-semibold font-body">Full Name</label>
                  <input required className="bg-white/5 border border-white/20 text-white rounded-xl p-3.5 focus:outline-none focus:border-primary focus:bg-white/10 transition-all placeholder:text-white/30" placeholder="John Doe" type="text"/>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-white/90 text-sm font-semibold font-body">Phone Number</label>
                  <input required className="bg-white/5 border border-white/20 text-white rounded-xl p-3.5 focus:outline-none focus:border-primary focus:bg-white/10 transition-all placeholder:text-white/30" placeholder="(281) 000-0000" type="tel"/>
                </div>
                <div className="flex flex-col gap-2 md:col-span-2">
                  <label className="text-white/90 text-sm font-semibold font-body">Email Address</label>
                  <input required className="bg-white/5 border border-white/20 text-white rounded-xl p-3.5 focus:outline-none focus:border-primary focus:bg-white/10 transition-all placeholder:text-white/30" placeholder="email@example.com" type="email"/>
                </div>
                <div className="flex flex-col gap-2 md:col-span-2">
                  <label className="text-white/90 text-sm font-semibold font-body">Type of Care Needed</label>
                  <select required className="bg-white/5 border border-white/20 text-white rounded-xl p-3.5 focus:outline-none focus:border-primary focus:bg-white/10 transition-all">
                    <option value="" className="text-navy">Select a service</option>
                    <option value="skilled-nursing" className="text-navy">Skilled Nursing</option>
                    <option value="physical-therapy" className="text-navy">Physical Therapy</option>
                    <option value="occupational-therapy" className="text-navy">Occupational Therapy</option>
                    <option value="home-health-aide" className="text-navy">Provider Attendant Services (PAS)</option>
                    <option value="remote-patient-monitoring" className="text-navy">Remote Patient Monitoring (RPM)</option>
                    <option value="hospice-care" className="text-navy">Hospice Care</option>
                    <option value="provider-services" className="text-navy">Provider Services</option>
                    <option value="general-inquiry" className="text-navy">General Inquiry</option>
                  </select>
                </div>
                <div className="md:col-span-2 pt-2">
                  <button className="w-full bg-primary text-white font-bold py-4 rounded-xl hover:bg-primary/90 transition-all text-lg uppercase tracking-wider shadow-lg shadow-primary/20" type="submit">
                    Send Request
                  </button>
                  <p className="text-white/40 text-xs mt-3 text-center font-body">By submitting, you agree to our Privacy Policy. This is not a binding agreement for services.</p>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-navy text-white/70 py-16 lg:py-20 px-6 lg:px-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 text-white mb-6">
              <span className="material-symbols-outlined text-primary text-3xl">medical_services</span>
              <h2 className="text-xl font-bold font-display">Lifecare Options</h2>
            </div>
            <p className="mb-6 max-w-md font-body leading-relaxed">Dedicated to providing the highest standard of clinical care in the comfort of your home. Licensed by the Texas Department of Health and Human Services and certified by Medicare.</p>
            <p className="text-xs text-white/50">Agency ID: TX-HHA-g908821 | Certified Medicare Agency</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6 font-sans uppercase text-sm tracking-widest">Location</h4>
            <address className="not-italic font-body space-y-2 mb-6">
              <p>123 Medical Center Blvd</p>
              <p>Katy, TX 77494</p>
              <p><a href="tel:+12815550199" className="hover:text-primary transition-colors">(281) 555-0199</a></p>
            </address>
            <a href="https://maps.google.com/?q=123+Medical+Center+Blvd,+Katy,+TX+77494" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary font-bold hover:underline text-sm">
              <span className="material-symbols-outlined text-sm">map</span>
              Get Directions
            </a>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6 font-sans uppercase text-sm tracking-widest">Connect</h4>
            <ul className="space-y-3 font-body">
              <li><a className="hover:text-primary transition-colors" href="/jobs">Jobs</a></li>
              <li><a className="hover:text-primary transition-colors" href="https://central.referralflow.health/" target="_blank" rel="noopener noreferrer">Refer a Patient</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Privacy Policy</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Patient Bill of Rights</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 mt-16 pt-8 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body">© 2024 Lifecare Options Home Health Services. All rights reserved.</p>
          <div className="flex gap-6">
            <a className="hover:text-white transition-colors font-body" href="https://facebook.com/lifecareoptions" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a className="hover:text-white transition-colors font-body" href="https://linkedin.com/company/lifecareoptions" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const {scrollYProgress} = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden bg-background-light text-navy">
      <SchemaInjector />

      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary z-[60] origin-left"
        style={{scaleX}}
      />

      <Header />

      <main className="flex-grow">
        <Hero />
        <Services />
        <Difference />
        <FAQ />
        <ServingArea />
        <ContactForm />
      </main>

      <Footer />
    </div>
  );
}
