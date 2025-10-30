import { Facebook, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark text-white text-center py-5 mt-5">
      <div className="container">
        {/* Brand */}
        <h3 className="fw-bold mb-3">Smart Paints</h3>
        <p className="text-light mb-4">
          Transforming spaces with premium quality paints and innovative color solutions
        </p>

        {/* Social Links */}
        <div className="d-flex justify-content-center gap-4 mb-4">
          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="d-flex align-items-center gap-2 text-white text-decoration-none px-3 py-2 rounded social-link facebook-link"
          >
            <Facebook size={20} />
            <span>Facebook</span>
          </a>

          <a
            href="https://twitter.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="d-flex align-items-center gap-2 text-white text-decoration-none px-3 py-2 rounded social-link twitter-link"
          >
            <Twitter size={20} />
            <span>Twitter</span>
          </a>

          <a
            href="https://www.linkedin.com/home"
            target="_blank"
            rel="noopener noreferrer"
            className="d-flex align-items-center gap-2 text-white text-decoration-none px-3 py-2 rounded social-link linkedin-link"
          >
            <Linkedin size={20} />
            <span>LinkedIn</span>
          </a>
        </div>

        {/* Bottom */}
        <p className="text-light m-0">© 2025 Smart Paints. All rights reserved.</p>
      </div>

      {/* Hover styles (can be moved to App.css) */}
      <style>{`
        .social-link {
          transition: all 0.3s ease;
        }
        .facebook-link:hover {
          color: #1877f2; /* Facebook Blue */
          background-color: rgba(255, 255, 255, 0.1);
        }
        .twitter-link:hover {
          color: #1da1f2; /* Twitter Blue */
          background-color: rgba(255, 255, 255, 0.1);
        }
        .linkedin-link:hover {
          color: #0a66c2; /* LinkedIn Blue */
          background-color: rgba(255, 255, 255, 0.1);
        }
      `}</style>
    </footer>
  );
}
