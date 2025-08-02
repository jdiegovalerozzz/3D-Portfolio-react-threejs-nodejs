import { socialImgs } from "../constants";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="flex flex-col justify-center">
          <p>My Portfolio.</p>
        </div>
        <div className="socials">
          {socialImgs.map((socialImg, index) => (
            <a
              key={index}
              className="icon"
              href={socialImg.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={socialImg.imgPath}
                alt={socialImg.name + " icon"}
                style={
                  socialImg.name === "github"
                    ? { width: "28px", height: "28px" }
                    : {}
                }
              />
            </a>
          ))}
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-center md:text-end">
            © {new Date().getFullYear()} Juan Valero. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;