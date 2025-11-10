"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroBillboardCarousel from "@/components/sections/hero/HeroBillboardCarousel";
import AboutFeature from "@/components/sections/about/AboutFeature";
import FeatureCardOne from "@/components/sections/feature/FeatureCardOne";
import ProductCardTwo from "@/components/sections/product/ProductCardTwo";
import PricingCardOne from "@/components/sections/pricing/PricingCardOne";
import MetricCardTwo from "@/components/sections/metrics/MetricCardTwo";
import TeamCardTwo from "@/components/sections/team/TeamCardTwo";
import TestimonialCardOne from "@/components/sections/testimonial/TestimonialCardOne";
import SocialProofOne from "@/components/sections/socialProof/SocialProofOne";
import FaqDouble from "@/components/sections/faq/FaqDouble";
import BlogCardOne from "@/components/sections/blog/BlogCardOne";
import ContactSplit from "@/components/sections/contact/ContactSplit";
import FooterLogoEmphasis from "@/components/sections/footer/FooterLogoEmphasis";
import { Award, BookOpen, Heart, HelpCircle, Home, Mail, Package, Palette, Settings, Sparkles, Star, TrendingUp, Users } from "lucide-react";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-bubble"
      defaultTextAnimation="entrance-slide"
      borderRadius="soft"
      contentWidth="large"
      sizing="medium"
      background="radialGradient"
      cardStyle="gradient-bordered"
      primaryButtonStyle="layered-depth"
      secondaryButtonStyle="layered"
      showBlurBottom={true}
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          navItems={[
            {"name": "About", "id": "about"},
            {"name": "Products", "id": "products"},
            {"name": "Process", "id": "process"},
            {"name": "Testimonials", "id": "testimonials"},
            {"name": "Contact", "id": "contact"}
          ]}
          brandName="ClayWorks Studio"
          button={{
            "text": "Shop Now",
            "href": "products"
          }}
        />
      </div>
      
      <div id="hero" data-section="hero">
        <HeroBillboardCarousel
          title="Handcrafted Ceramic & Clay Treasures"
          description="Discover our unique collection of handmade cups, bowls, and pottery pieces crafted with love from natural clay and ceramic materials"
          tag="Artisan Made"
          tagIcon={Sparkles}
          buttons={[
            {"text": "Browse Collection", "href": "products"},
            {"text": "Learn Our Story", "href": "about"}
          ]}
          mediaItems={[
            {"imageSrc": "/placeholders/placeholder1.webp", "imageAlt": "Handmade ceramic coffee cup"},
            {"imageSrc": "/placeholders/placeholder1.webp", "imageAlt": "Artisan pottery bowl"},
            {"imageSrc": "/placeholders/placeholder1.webp", "imageAlt": "Clay mug on pottery wheel"},
            {"imageSrc": "/placeholders/placeholder1.webp", "imageAlt": "Ceramic tea cup"},
            {"imageSrc": "/placeholders/placeholder1.webp", "imageAlt": "Pottery studio ceramic collection"}
          ]}
        />
      </div>
      
      <div id="about" data-section="about">
        <AboutFeature
          title="Every piece tells a story of dedication, craftsmanship, and the timeless art of pottery. Our artisans pour their hearts into creating functional art that brings warmth to your daily rituals."
          features={[
            {"icon": Palette, "title": "Artisan Crafted", "description": "Each piece is individually shaped and glazed by skilled artisans using traditional pottery techniques passed down through generations."},
            {"icon": "Leaf", "title": "Natural Materials", "description": "We source only the finest natural clay and ceramic materials, ensuring each piece is eco-friendly and sustainable."},
            {"icon": "Flame", "title": "Kiln Fired", "description": "Every item is carefully fired in our kilns at precise temperatures to create durable, long-lasting pottery that stands the test of time."},
            {"icon": Heart, "title": "Made with Love", "description": "Our passion for pottery shines through in every curve, glaze, and finish, creating pieces that bring joy to your everyday moments."}
          ]}
        />
      </div>
      
      <div id="process" data-section="process">
        <FeatureCardOne
          title="Our Artisan Process"
          description="From raw clay to finished masterpiece, discover the meticulous process behind every handcrafted piece"
          tag="Craftsmanship"
          tagIcon={Settings}
          textboxLayout="default"
          animationType="slide-up"
          gridVariant="three-columns-all-equal-width"
          features={[
            {"title": "Clay Preparation", "description": "We carefully select and prepare premium clay, kneading and conditioning it to achieve the perfect consistency for shaping.", "imageSrc": "/placeholders/placeholder1.webp", "imageAlt": "Clay preparation process"},
            {"title": "Hand Shaping", "description": "Each piece is individually shaped on the pottery wheel or hand-molded, ensuring unique character and artisan touch.", "imageSrc": "/placeholders/placeholder1.webp", "imageAlt": "Hand shaping pottery"},
            {"title": "Kiln Firing", "description": "The final firing process in our kilns transforms raw clay into durable, beautiful ceramic pieces ready for your home.", "imageSrc": "/placeholders/placeholder1.webp", "imageAlt": "Kiln firing process"}
          ]}
        />
      </div>
      
      <div id="products" data-section="products">
        <ProductCardTwo
          title="Featured Collection"
          description="Explore our curated selection of handcrafted ceramic and clay pieces, each one unique and made with care"
          tag="Bestsellers"
          tagIcon={Star}
          textboxLayout="default"
          animationType="slide-up"
          gridVariant="three-columns-all-equal-width"
          products={[
            {"id": "1", "brand": "ClayWorks Studio", "name": "Artisan Coffee Mug", "price": "$45.00", "rating": 5, "reviewCount": "127", "imageSrc": "/placeholders/placeholder1.webp", "imageAlt": "Handmade ceramic coffee mug"},
            {"id": "2", "brand": "ClayWorks Studio", "name": "Ceramic Tea Set", "price": "$89.00", "rating": 5, "reviewCount": "94", "imageSrc": "/placeholders/placeholder1.webp", "imageAlt": "Ceramic tea set"},
            {"id": "3", "brand": "ClayWorks Studio", "name": "Hand-thrown Bowl Set", "price": "$65.00", "rating": 5, "reviewCount": "203", "imageSrc": "/placeholders/placeholder1.webp", "imageAlt": "Handmade ceramic bowls"},
            {"id": "4", "brand": "ClayWorks Studio", "name": "Decorative Vase", "price": "$75.00", "rating": 5, "reviewCount": "89", "imageSrc": "/placeholders/placeholder1.webp", "imageAlt": "Ceramic decorative vase"},
            {"id": "5", "brand": "ClayWorks Studio", "name": "Dinner Plate Set", "price": "$120.00", "rating": 5, "reviewCount": "156", "imageSrc": "/placeholders/placeholder1.webp", "imageAlt": "Handmade ceramic plates"},
            {"id": "6", "brand": "ClayWorks Studio", "name": "Rustic Mug Collection", "price": "$135.00", "rating": 5, "reviewCount": "78", "imageSrc": "/placeholders/placeholder1.webp", "imageAlt": "Ceramic mug collection"}
          ]}
        />
      </div>
      
      <div id="pricing" data-section="pricing">
        <PricingCardOne
          title="Choose Your Collection"
          description="Select the perfect handcrafted pottery collection for your home or as a thoughtful gift"
          tag="Collections"
          tagIcon={Package}
          textboxLayout="default"
          animationType="slide-up"
          plans={[
            {"id": "starter", "badge": "Perfect Start", "badgeIcon": Sparkles, "price": "$75", "subtitle": "Ideal for pottery enthusiasts beginning their collection", "features": ["2 handcrafted mugs", "1 small bowl", "Gift packaging included", "Care instructions guide"]},
            {"id": "home", "badge": "Most Popular", "badgeIcon": Home, "price": "$150", "subtitle": "Complete set for daily use and entertaining guests", "features": ["4 ceramic mugs", "2 serving bowls", "4 dessert plates", "Custom glaze options", "Free shipping"]}
          ]}
        />
      </div>
      
      <div id="metrics" data-section="metrics">
        <MetricCardTwo
          title="Our Craft by Numbers"
          description="Years of dedication and countless satisfied customers speak to our commitment to quality"
          tag="Achievements"
          tagIcon={TrendingUp}
          textboxLayout="default"
          animationType="slide-up"
          gridVariant="four-items-2x2-equal-grid"
          metrics={[
            {"id": "1", "value": "2,500+", "description": "Handcrafted Pieces Created"},
            {"id": "2", "value": "850+", "description": "Happy Customers Worldwide"},
            {"id": "3", "value": "12", "description": "Years of Pottery Expertise"},
            {"id": "4", "value": "98%", "description": "Customer Satisfaction Rate"}
          ]}
        />
      </div>
      
      <div id="team" data-section="team">
        <TeamCardTwo
          title="Meet Our Artisans"
          description="The talented hands and creative minds behind every unique piece in our collection"
          tag="Our Team"
          tagIcon={Users}
          textboxLayout="default"
          animationType="slide-up"
          gridVariant="two-columns-alternating-heights"
          members={[
            {"id": "1", "name": "Maria Rodriguez", "role": "Master Potter", "description": "With over 15 years of experience, Maria specializes in traditional pottery techniques and oversees our quality standards.", "imageSrc": "/placeholders/placeholder1.webp", "imageAlt": "Maria Rodriguez, Master Potter", "socialLinks": [{"icon": "Instagram", "url": "https://instagram.com/maria_pottery"}]},
            {"id": "2", "name": "James Chen", "role": "Glaze Specialist", "description": "James brings innovation to our glazing process, creating unique color combinations and finishes that make each piece special.", "imageSrc": "/placeholders/placeholder1.webp", "imageAlt": "James Chen, Glaze Specialist", "socialLinks": [{"icon": "Linkedin", "url": "https://linkedin.com/in/jameschen"}]}
          ]}
        />
      </div>
      
      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="What Our Customers Say"
          description="Real stories from pottery lovers who have made our handcrafted pieces part of their daily lives"
          tag="Customer Love"
          tagIcon={Heart}
          textboxLayout="default"
          animationType="slide-up"
          gridVariant="three-columns-all-equal-width"
          testimonials={[
            {"id": "1", "name": "Sarah Williams", "role": "Interior Designer", "company": "Home & Garden Co.", "rating": 5, "imageSrc": "/placeholders/placeholder1.webp", "imageAlt": "Sarah Williams"},
            {"id": "2", "name": "Michael Thompson", "role": "Restaurant Owner", "company": "Organic Bistro", "rating": 5, "imageSrc": "/placeholders/placeholder1.webp", "imageAlt": "Michael Thompson"},
            {"id": "3", "name": "Emily Davis", "role": "Art Collector", "company": "Modern Living", "rating": 5, "imageSrc": "/placeholders/placeholder1.webp", "imageAlt": "Emily Davis"},
            {"id": "4", "name": "David Kim", "role": "Chef", "company": "Farm Table Restaurant", "rating": 5, "imageSrc": "/placeholders/placeholder1.webp", "imageAlt": "David Kim"},
            {"id": "5", "name": "Lisa Brown", "role": "Homemaker", "company": "Family Home", "rating": 5, "imageSrc": "/placeholders/placeholder1.webp", "imageAlt": "Lisa Brown"}
          ]}
        />
      </div>
      
      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          title="Trusted by Leading Brands"
          description="Our handcrafted pottery has found its way into homes, restaurants, and businesses worldwide"
          tag="Featured In"
          tagIcon={Award}
          textboxLayout="default"
          logos={[
            "/placeholders/placeholder1.webp",
            "/placeholders/placeholder1.webp",
            "/placeholders/placeholder1.webp",
            "/placeholders/placeholder1.webp",
            "/placeholders/placeholder1.webp",
            "/placeholders/placeholder1.webp",
            "/placeholders/placeholder1.webp"
          ]}
        />
      </div>
      
      <div id="faq" data-section="faq">
        <FaqDouble
          title="Frequently Asked Questions"
          description="Everything you need to know about our handcrafted pottery and ordering process"
          tag="Help Center"
          tagIcon={HelpCircle}
          textboxLayout="default"
          animationType="smooth"
          faqs={[
            {"id": "1", "title": "Are all pieces truly handmade?", "content": "Yes, every single piece in our collection is individually crafted by hand using traditional pottery techniques. No two pieces are exactly alike, making each one unique."},
            {"id": "2", "title": "What materials do you use?", "content": "We use only premium natural clay and ceramic materials sourced from trusted suppliers. All our glazes are non-toxic and food-safe."},
            {"id": "3", "title": "How long does shipping take?", "content": "Standard shipping takes 5-7 business days within the US. International shipping varies by location but typically takes 10-14 business days."},
            {"id": "4", "title": "Do you offer custom orders?", "content": "Absolutely! We love creating custom pieces. Contact us with your ideas and we'll work with you to create something special. Custom orders typically take 3-4 weeks."},
            {"id": "5", "title": "How should I care for my pottery?", "content": "Our pottery is dishwasher safe, but we recommend gentle hand washing for longevity. Avoid extreme temperature changes and store carefully to prevent chips."},
            {"id": "6", "title": "What if my item arrives damaged?", "content": "We carefully package every item, but if damage occurs during shipping, we'll replace it immediately at no cost. Just contact us within 48 hours of delivery."}
          ]}
        />
      </div>
      
      <div id="blog" data-section="blog">
        <BlogCardOne
          title="Latest from the Studio"
          description="Behind-the-scenes stories, pottery tips, and updates from our artisan workshop"
          tag="Blog"
          tagIcon={BookOpen}
          textboxLayout="default"
          animationType="slide-up"
          blogs={[
            {"id": "1", "category": "Process", "title": "The Art of Glazing: Colors and Techniques", "excerpt": "Discover the magical transformation that happens when glaze meets clay in the kiln", "imageSrc": "/placeholders/placeholder1.webp", "imageAlt": "Glazing process", "authorName": "Maria Rodriguez", "authorAvatar": "/placeholders/placeholder1.webp", "date": "15 Jan 2025"},
            {"id": "2", "category": "Tips", "title": "Caring for Your Handmade Pottery", "excerpt": "Essential tips to keep your ceramic treasures beautiful for years to come", "imageSrc": "/placeholders/placeholder1.webp", "imageAlt": "Pottery care", "authorName": "James Chen", "authorAvatar": "/placeholders/placeholder1.webp", "date": "10 Jan 2025"},
            {"id": "3", "category": "Stories", "title": "From Clay to Cup: A Potter's Journey", "excerpt": "Follow the complete transformation from raw clay to your favorite morning mug", "imageSrc": "/placeholders/placeholder1.webp", "imageAlt": "Potter's journey", "authorName": "Maria Rodriguez", "authorAvatar": "/placeholders/placeholder1.webp", "date": "5 Jan 2025"}
          ]}
        />
      </div>
      
      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Stay Connected"
          title="Join Our Pottery Community"
          description="Get the latest updates on new pieces, pottery workshops, and exclusive offers delivered to your inbox"
          tagIcon={Mail}
          inputPlaceholder="Enter your email address"
          buttonText="Subscribe"
          termsText="By subscribing, you agree to receive updates about our latest pottery collections and special offers. Unsubscribe anytime."
          imageSrc="/placeholders/placeholder1.webp"
          imageAlt="Pottery studio workspace"
          mediaPosition="right"
        />
      </div>
      
      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="ClayWorks Studio"
          columns={[
            {"items": [{"label": "About Us", "href": "about"}, {"label": "Our Process", "href": "process"}, {"label": "Artisan Team", "href": "team"}]},
            {"items": [{"label": "All Products", "href": "products"}, {"label": "Collections", "href": "pricing"}, {"label": "Custom Orders", "href": "contact"}]},
            {"items": [{"label": "Customer Stories", "href": "testimonials"}, {"label": "Care Instructions", "href": "faq"}, {"label": "Studio Blog", "href": "blog"}]},
            {"items": [{"label": "Contact Us", "href": "contact"}, {"label": "FAQ", "href": "faq"}, {"label": "Shipping Info", "href": "faq"}]}
          ]}
        />
      </div>
    </ThemeProvider>
  );
}