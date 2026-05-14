"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardTwentySix from '@/components/sections/feature/FeatureCardTwentySix';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import { Cog, FileText, Headphones, ListChecks, Phone, ShieldCheck } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="medium"
        sizing="mediumLargeSizeMediumTitles"
        background="circleGradient"
        cardStyle="gradient-mesh"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Products",
          id: "products",
        },
        {
          name: "Packages",
          id: "packages",
        },
        {
          name: "Profile",
          id: "profile",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Nokhbat Al-Dar"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlay
      title="Smart Solar Energy Solutions for Homes and Businesses in Iraq"
      description="Nokhbat Al-Dar General Trading Company provides integrated solar energy solutions, from studying customer needs and supplying equipment to installation, operation, and follow-up."
      buttons={[
        {
          text: "WhatsApp",
          href: "https://wa.me/9647803900800",
        },
        {
          text: "Request a Quote",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/factory-managers-talk-about-new-photovoltaics-materials-internet-videocall_482257-119361.jpg?_wi=1"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/modern-convention-center_116348-20.jpg",
          alt: "Modern convention center",
        },
        {
          src: "http://img.b2bpic.net/free-photo/beach-with-giant-sculptures-pigeons_1127-2264.jpg",
          alt: "Beach with giant sculptures of pigeons",
        },
        {
          src: "http://img.b2bpic.net/free-photo/wakeboard-wakeboarding-jumping-sunset_1321-1300.jpg",
          alt: "wakeboard. wakeboarding jumping at sunset",
        },
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-aerial-view-beach-sea_74190-6818.jpg",
          alt: "Beautiful aerial view of beach and sea",
        },
        {
          src: "http://img.b2bpic.net/free-photo/solar-panels-plant-manager-presents-manufacturing-strategies-investors_482257-123435.jpg",
          alt: "Solar panels plant manager presents manufacturing strategies to investors",
        },
      ]}
      avatarText="Trusted by 500+ satisfied clients across Iraq"
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="About Us"
      title="Professional Solar Trading in Iraq"
      description="Nokhbat Al-Dar General Trading Company Ltd. is an Iraqi company working in general trading and solar energy solutions for homes and businesses."
      subdescription="We focus on practical, well-studied solar systems based on suitable equipment, organized implementation, and clear after-sales follow-up."
      icon={ShieldCheck}
      imageSrc="http://img.b2bpic.net/free-photo/factory-management-executives-discuss-automation-strategies_482257-123426.jpg?_wi=1"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwentySix
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Load Study",
          description: "Accurate analysis of your energy requirements.",
          buttonIcon: "Zap",
          imageSrc: "http://img.b2bpic.net/free-photo/male-expert-uses-tablet-with-chroma-key-display-leveraging-dashboards_482257-126212.jpg?_wi=1",
          imageAlt: "smart energy monitoring dashboard",
        },
        {
          title: "System Design",
          description: "Custom designs for efficiency and durability.",
          buttonIcon: "Settings",
          imageSrc: "http://img.b2bpic.net/free-photo/factory-managers-talk-about-new-photovoltaics-materials-internet-videocall_482257-119361.jpg?_wi=2",
          imageAlt: "smart energy monitoring dashboard",
        },
        {
          title: "Equipment Supply",
          description: "High-quality panels, batteries, and inverters.",
          buttonIcon: "Package",
          imageSrc: "http://img.b2bpic.net/free-photo/factory-management-executives-discuss-automation-strategies_482257-123426.jpg?_wi=2",
          imageAlt: "smart energy monitoring dashboard",
        },
        {
          title: "Maintenance",
          description: "Ongoing support and performance testing.",
          buttonIcon: "Wrench",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-man-working-service_23-2150171258.jpg?_wi=1",
          imageAlt: "smart energy monitoring dashboard",
        },
      ]}
      title="Solar Energy Services"
      description="Integrated professional services for complete energy independence."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Solar Panels",
          price: "Contact for pricing",
          imageSrc: "http://img.b2bpic.net/free-photo/u-bend_181624-29269.jpg",
        },
        {
          id: "p2",
          name: "Lithium Batteries",
          price: "Contact for pricing",
          imageSrc: "http://img.b2bpic.net/free-photo/research-development-experts-meet-talk-about-solar-panels-improvements_482257-123401.jpg",
        },
        {
          id: "p3",
          name: "Inverters",
          price: "Contact for pricing",
          imageSrc: "http://img.b2bpic.net/free-photo/businessman-with-calculator_1134-628.jpg",
        },
        {
          id: "p4",
          name: "Protection Devices",
          price: "Contact for pricing",
          imageSrc: "http://img.b2bpic.net/free-photo/wind-turbines-field-generating-energy_23-2148895376.jpg",
        },
        {
          id: "p5",
          name: "Cabling",
          price: "Contact for pricing",
          imageSrc: "http://img.b2bpic.net/free-photo/man-with-white-helmet-near-solar-panel_1157-29992.jpg",
        },
        {
          id: "p6",
          name: "Monitoring Systems",
          price: "Contact for pricing",
          imageSrc: "http://img.b2bpic.net/free-photo/wind-turbines-field-generating-energy_23-2148895377.jpg",
        },
      ]}
      title="Reliable Equipment"
      description="Top-tier components for maximum system lifespan."
    />
  </div>

  <div id="smart" data-section="smart">
      <FeatureCardTwentySix
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Production Tracking",
          description: "Monitor real-time energy output.",
          buttonIcon: "Activity",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-man-working-service_23-2150171258.jpg?_wi=2",
          imageAlt: "solar installation maintenance",
        },
        {
          title: "Battery Insights",
          description: "Status and health tracking.",
          buttonIcon: "BatteryCharging",
          imageSrc: "http://img.b2bpic.net/free-photo/factory-managers-talk-about-new-photovoltaics-materials-internet-videocall_482257-119361.jpg?_wi=3",
          imageAlt: "solar installation maintenance",
        },
        {
          title: "Technical Alerts",
          description: "Early issue detection.",
          buttonIcon: "AlertCircle",
          imageSrc: "http://img.b2bpic.net/free-photo/factory-management-executives-discuss-automation-strategies_482257-123426.jpg?_wi=3",
          imageAlt: "solar installation maintenance",
        },
        {
          title: "Data Analysis",
          description: "Optimization for efficiency.",
          buttonIcon: "Database",
          imageSrc: "http://img.b2bpic.net/free-photo/male-expert-uses-tablet-with-chroma-key-display-leveraging-dashboards_482257-126212.jpg?_wi=2",
          imageAlt: "solar installation maintenance",
        },
      ]}
      title="Smart AI Monitoring"
      description="Track production, consumption, and alerts in real-time."
    />
  </div>

  <div id="packages" data-section="packages">
      <PricingCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "basic",
          badge: "Essential",
          price: "Request Quote",
          subtitle: "For basic home loads",
          features: [
            "Load Study",
            "Panel Supply",
            "Installation",
          ],
          buttons: [
            {
              text: "Contact Us",
              href: "#contact",
            },
          ],
        },
        {
          id: "pro",
          badge: "Advanced",
          price: "Request Quote",
          subtitle: "For advanced home/business",
          features: [
            "Load Study",
            "Monitoring",
            "Maintenance",
          ],
          buttons: [
            {
              text: "Contact Us",
              href: "#contact",
            },
          ],
        },
        {
          id: "comm",
          badge: "Commercial",
          price: "Request Quote",
          subtitle: "For commercial projects",
          features: [
            "Full Design",
            "System Operation",
            "Support",
          ],
          buttons: [
            {
              text: "Contact Us",
              href: "#contact",
            },
          ],
        },
      ]}
      title="Solar System Packages"
      description="Flexible plans designed to fit different needs and budgets."
    />
  </div>

  <div id="process" data-section="process">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "1",
          title: "Contact",
          description: "Initial reachout",
          icon: Phone,
        },
        {
          id: "m2",
          value: "2",
          title: "Survey",
          description: "Load data study",
          icon: ListChecks,
        },
        {
          id: "m3",
          value: "3",
          title: "Install",
          description: "Professional setup",
          icon: Cog,
        },
        {
          id: "m4",
          value: "4",
          title: "Support",
          description: "After-sales care",
          icon: Headphones,
        },
      ]}
      title="Work Process"
      description="Clear steps from consultation to system handover."
    />
  </div>

  <div id="why" data-section="why">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Technical Team",
          role: "Specialized",
          company: "Nokhbat Al-Dar",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/businessmen-photovoltaics-factory-doing-financial-investments_482257-120645.jpg",
          imageAlt: "Businessmen in photovoltaics factory doing financial investments",
        },
        {
          id: "t2",
          name: "Contracts",
          role: "Transparent",
          company: "Nokhbat Al-Dar",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/factory-managers-talk-about-new-photovoltaics-materials-internet-videocall_482257-119361.jpg?_wi=4",
          imageAlt: "Businessmen in photovoltaics factory doing financial investments",
        },
        {
          id: "t3",
          name: "Supply Chain",
          role: "Efficient",
          company: "Nokhbat Al-Dar",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/factory-management-executives-discuss-automation-strategies_482257-123426.jpg?_wi=4",
          imageAlt: "Businessmen in photovoltaics factory doing financial investments",
        },
        {
          id: "t4",
          name: "Quality Focus",
          role: "Standardized",
          company: "Nokhbat Al-Dar",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/male-expert-uses-tablet-with-chroma-key-display-leveraging-dashboards_482257-126212.jpg?_wi=3",
          imageAlt: "Businessmen in photovoltaics factory doing financial investments",
        },
        {
          id: "t5",
          name: "Follow-up",
          role: "Ongoing",
          company: "Nokhbat Al-Dar",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-man-working-service_23-2150171258.jpg?_wi=3",
          imageAlt: "Businessmen in photovoltaics factory doing financial investments",
        },
      ]}
      kpiItems={[
        {
          value: "Registered",
          label: "Iraqi Company",
        },
        {
          value: "Organized",
          label: "Professional Business",
        },
        {
          value: "Reliable",
          label: "After-sales Support",
        },
      ]}
      title="Why Choose Us"
      description="We treat solar as a practical, well-studied solution."
    />
  </div>

  <div id="profile" data-section="profile">
      <TestimonialAboutCard
      useInvertedBackground={true}
      tag="Official Information"
      title="Company Profile"
      description="This profile highlights our official activity in solar energy trading and solutions, intended for institutional and banking cooperation."
      subdescription="We operate transparently with official business presence across Iraq."
      icon={FileText}
      imageSrc="http://img.b2bpic.net/free-photo/medium-shot-men-working-project-together_23-2148920574.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Does it work at night?",
          content: "Yes, with suitable battery storage.",
        },
        {
          id: "f2",
          title: "Can I run ACs?",
          content: "Yes, following an accurate load study.",
        },
        {
          id: "f3",
          title: "Do you provide maintenance?",
          content: "Yes, maintenance and follow-up are included.",
        },
        {
          id: "f4",
          title: "Is capacity scalable?",
          content: "Yes, systems can be scaled for your needs.",
        },
      ]}
      sideTitle="Common Questions"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      tag="Get in Touch"
      title="Contact Us"
      description="Phone: 009647803900800 | Email: info@nokhbat-aldar.com | Address: Zayouna, Baghdad."
      imageSrc="http://img.b2bpic.net/free-photo/specialist-technician-professional-engineer-with-laptop-tablet-maintenance-checking-installing-solar-roof-panel-factory-rooftop-sunlight-engineers-team-survey-check-solar-panel-roof_609648-2178.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Nokhbat Al-Dar"
      leftLink={{
        text: "Terms of Service",
        href: "#",
      }}
      rightLink={{
        text: "Contact Us",
        href: "#contact",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
