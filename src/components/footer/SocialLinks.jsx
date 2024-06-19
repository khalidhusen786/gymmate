import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaXTwitter,
  FaInstagram,
  FaLinkedin,
  FaLink,
} from "react-icons/fa6";

const linkStyles = `focus rounded-full bg-gray-50 p-4 text-gray-400 hover:bg-red hover:text-white`;

function SocialLinks() {
  return (
    <ul className="flex gap-2">
      <Link className={linkStyles} to="https://www.facebook.com/people/DesertByte/61558314994594/?mibextid=ZbWKwL" target="_blank" >
        <FaFacebookF />
      </Link>
      <Link className={linkStyles} to="https://x.com/desertbyteqa" target="_blank">
        <FaXTwitter />
      </Link>
      <Link className={linkStyles} to="https://www.instagram.com/desertbyteqa/?igsh=MXQ0eTJxeGk3NmN3Zw%3D%3D" target="_blank">
        <FaInstagram />
      </Link>
      <Link className={linkStyles} to="https://www.linkedin.com/company/desertbyte/" target="_blank">
        <FaLinkedin />
      </Link>
    </ul>
  );
}

export default SocialLinks;
