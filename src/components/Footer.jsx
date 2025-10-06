import { FaFacebook, FaInstagram, FaTiktok } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer bg-dark text-white mt-5 py-4">
      <div className="container">
        <div className="row align-items-center">
          {/* Texto del Footer */}
          <div className="col-12 col-md-6 text-center text-md-start mb-3 mb-md-0">
            <p className="mb-0">
              &copy; 2025{" "}
              <a
                target="_blank"
                rel="noreferrer"
                href="https://www.urianviera.com"
                className="text-white text-decoration-none"
              >
                Ali
              </a>{" "}
              || Todos los derechos reservados.
            </p>
          </div>
          {/* Íconos Sociales */}
          <div className="col-12 col-md-6 text-center text-md-end">
            <div className="social-icons d-inline-flex justify-content-center">
              <a
                target="_blank"
                rel="noreferrer"
                href="https://www.facebook.com/share/1D29Egn3Yw/"
                className="text-white me-3"
              >
                <FaFacebook />
              </a>
              <a
                target="_blank"
                rel="noreferrer"
                href="https://www.instagram.com/ali_accesorios_25?igsh=aHhtY3NyODEzanh1"
                className="text-white me-3"
              >
                <FaInstagram />
              </a>
              <a
                target="_blank"
                rel="noreferrer"
                href="https://www.tiktok.com/@alicuteaccesorios10?_t=ZS-8ztvU9Tnnft&_r=1"
                className="text-white"
              >
                <FaTiktok />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
