"use client";

import "bootstrap/dist/css/bootstrap.min.css";
import './style.css';
import { Container, Navbar, Nav, NavDropdown } from "react-bootstrap";
import { Instagram, Gem, Sunglasses, Bag } from 'react-bootstrap-icons';

const TopNav = () => (
  <Navbar className="navbar-custom fixed-top" expand="lg">
    <Container fluid className="px-4 position-relative">
      {/* Left: Chrome Cross Dropdown */}
      <NavDropdown title="✤" id="chrome-dropdown" className="chrome-cross">
        <NavDropdown.Item href="#">JEWELRY</NavDropdown.Item>
        <NavDropdown.Item href="#">EYEWEAR</NavDropdown.Item>
        <NavDropdown.Item href="#">APPAREL</NavDropdown.Item>
        <NavDropdown.Divider />
        <NavDropdown.Item href="#">ACCESSORIES</NavDropdown.Item>
        <NavDropdown.Item href="#">FURNITURE</NavDropdown.Item>
      </NavDropdown>
      
      {/* Center: Logo */}
      <div className="position-absolute top-50 start-50 translate-middle">
        <a href="#">
          <img 
            src="/Chrome-Hearts-Logo-PNG-Pic.png" 
            alt="Chrome Hearts Logo" 
            style={{ height: '220px' }}
          />
        </a>
      </div>
      
      {/* Right: Login and Bag */}
      <Nav className="ms-auto">
        <Nav.Link className="text-dark" href="#">LOGIN</Nav.Link>
        <Nav.Link className="text-dark" href="#">/ BAG 0</Nav.Link>
      </Nav>
    </Container>
  </Navbar>
);

const HeroSection = () => (
  <section className="hero-section">
    <img 
      src="/chromeback.png.webp" 
      alt="Chrome Hearts Background" 
      className="hero-image"
    />
  </section>
);

const FeaturedCollections = () => (
  <section className="content-section">
    <Container>
      <h2 className="text-center mb-5" style={{ letterSpacing: '2px', fontWeight: 'bold' }}>
        FEATURED COLLECTIONS
      </h2>
      
      <div className="row">
        <div className="col-md-4">
          <div className="product-card">
            <div style={{ 
              height: '300px', 
              backgroundColor: '#e0e0e0', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center' 
            }}>
              <Gem style={{ fontSize: '4rem', color: '#666' }} />
            </div>
            <h5 className="mt-3">JEWELRY</h5>
            <p style={{ fontSize: '0.85rem', color: '#666' }}>
              Handcrafted sterling silver pieces
            </p>
          </div>
        </div>
        
        <div className="col-md-4">
          <div className="product-card">
            <div style={{ 
              height: '300px', 
              backgroundColor: '#e0e0e0', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center' 
            }}>
              <Sunglasses style={{ fontSize: '4rem', color: '#666' }} />
            </div>
            <h5 className="mt-3">EYEWEAR</h5>
            <p style={{ fontSize: '0.85rem', color: '#666' }}>
              Iconic frames & sunglasses
            </p>
          </div>
        </div>
        
        <div className="col-md-4">
          <div className="product-card">
            <div style={{ 
              height: '300px', 
              backgroundColor: '#e0e0e0', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center' 
            }}>
              <Bag style={{ fontSize: '4rem', color: '#666' }} />
            </div>
            <h5 className="mt-3">LEATHER GOODS</h5>
            <p style={{ fontSize: '0.85rem', color: '#666' }}>
              Premium bags & accessories
            </p>
          </div>
        </div>
      </div>
    </Container>
  </section>
);

const Footer = () => (
  <footer>
    <Container fluid className="px-4">
      <div className="row align-items-center">
        {/* Left: Footer Links */}
        <div className="col-md-6">
          <div className="footer-links justify-content-start">
            <a href="#">TERMS</a>
            <a href="#">CA SUPPLY CHAIN ACT</a>
            <a href="#">PRIVACY</a>
          </div>
        </div>
        
        {/* Right: More Links */}
        <div className="col-md-6">
          <div className="footer-links justify-content-end">
            <a href="#">GENERAL</a>
            <a href="#">CONTACT</a>
            <a href="#">US 🇺🇸</a>
          </div>
        </div>
      </div>
      
      {/* Center: Social Media */}
      <div className="footer-social">
        <a href="#" aria-label="Instagram">
          <Instagram />
        </a>
      </div>
      
      {/* Copyright */}
      <div className="row">
        <div className="col-12">
          <p className="footer-copyright mb-0">
            © 2025 CHROME HEARTS LLC. ALL RIGHTS RESERVED
          </p>
        </div>
      </div>
    </Container>
  </footer>
);

export default function Home() {
  return (
    <main>
      <HeroSection />
      <TopNav />
      <FeaturedCollections />
      <Footer />
    </main>
  );
}