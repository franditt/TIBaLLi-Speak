/*eslint-disable*/
import React from "react";
import { Link } from "react-router-dom";

// components

export default function Navbar(props) {
  const [navbarOpen, setNavbarOpen] = React.useState(false);
  return (
    <>
      <nav className="top-0 absolute z-50 w-full flex flex-wrap items-center justify-between px-2 py-3 navbar-expand-lg">
        <div className="container px-4 mx-auto flex flex-wrap items-center justify-between">
          <div className="w-full relative flex justify-between lg:w-auto lg:static lg:block lg:justify-start">
            <Link
              className="text-white text-sm font-bold leading-relaxed inline-block mr-4 py-2 whitespace-nowrap uppercase"
              to="/"
            >
              <img
                src={require("assets/logo/W4RA_logo.jpg").default}
                //src={require("assets/logo/w4ra_transparent.png").default}
                alt="Logo"
                className="h-auto max-h-8 border-white border-2"
                style={{
                  aspectRatio: "9/4",
                  height: "40px",
                  padding: "2px",
                  boxShadow: "0 2px 15px rgba(0, 0, 0, 0.8)",
                }}
              />{" "}
            </Link>
            <Link
              className="text-white text-sm font-bold leading-relaxed inline-block mr-4 py-2 whitespace-nowrap uppercase"
              to="/"
            >
              <img
                src={require("assets/logo/logo_Tiballi.png").default}
                //src={require("assets/logo/w4ra_transparent.png").default}
                alt="Logo"
                className="h-auto max-h-8 border-white border-2"
                style={{
                  aspectRatio: "13/4",
                  height: "40px",
                  padding: "2px",
                  boxShadow: "0 2px 15px rgba(0, 0, 0, 0.8)",
                }}
              />{" "}
            </Link>
            <button
              className="cursor-pointer text-xl leading-none px-3 py-1 border border-solid border-transparent rounded bg-transparent block lg:hidden outline-none focus:outline-none"
              type="button"
              onClick={() => setNavbarOpen(!navbarOpen)}
            >
              <i className="text-white fas fa-bars"></i>
            </button>
          </div>
          <div
            className={
              "lg:flex flex-grow items-center bg-white lg:bg-opacity-0 lg:shadow-none" +
              (navbarOpen ? " block rounded shadow-lg" : " hidden")
            }
            id="example-navbar-warning"
          >
            <ul className="flex flex-col lg:flex-row list-none mr-auto">
              <li className="flex items-center">
                <a
                  className="lg:text-white lg:hover:text-blueGray-200 text-blueGray-700 px-3 py-4 lg:py-2 flex items-center text-xs uppercase font-bold"
                  href="./"
                >
                  <i className="lg:text-blueGray-200 text-blueGray-400 fa fa-microphone text-lg leading-lg mr-2" />{" "}
                  Record words
                </a>
              </li>
              <li className="flex items-center">
                <a
                  className="lg:text-white lg:hover:text-blueGray-200 text-blueGray-700 px-3 py-4 lg:py-2 flex items-center text-xs uppercase font-bold"
                  href="./about-us"
                >
                  <i className="lg:text-blueGray-200 text-blueGray-400 far fa-building text-lg leading-lg mr-2" />{" "}
                  About Us
                </a>
              </li>
            </ul>
            <ul className="flex flex-col lg:flex-row list-none lg:ml-auto">
              <li className="flex items-center">
                <a
                  href="https://drive.google.com/file/d/1XfdlAdz_hYUTAxK8-eVAs0Hv4lC9_9mv/view?usp=share_link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {" "}
                  <span className="lg:text-white lg:hover:text-blueGray-200 text-blueGray-700 px-3 py-4 lg:py-2 items-center text-xs uppercase font-bold">
                    {" "}
                    Get the app on APK:
                  </span>
                  <button
                    className="bg-white text-blueGray-700 active:bg-blueGray-50 text-xs font-bold uppercase px-4 py-2 rounded shadow hover:shadow-md outline-none focus:outline-none lg:mr-1 lg:mb-0 ml-3 mb-3 ease-linear transition-all duration-150"
                    type="button"
                  >
                    <i className="fas fa-arrow-alt-circle-down"></i> Download
                  </button>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
