import React from "react";

import Navbar from "components/Navbars/AuthNavbar.js";
import Footer from "components/Footers/Footer.js";
import Grid from "@mui/material/Grid";
import "./aboutUs.css"; // import CSS file here

export default function Profile() {
  return (
    <>
      <Navbar transparent />
      <main className="profile-page">
        <section className="relative block h-500-px">
          <div
            className="absolute top-0 w-full h-full bg-center bg-cover"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1578174756708-b11252ec6e01?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2664&q=80')",
            }}
          >
            <span
              id="blackOverlay"
              className="w-full h-full absolute opacity-50"
            ></span>
          </div>
          <div
            className="top-auto bottom-0 left-0 right-0 w-full absolute pointer-events-none overflow-hidden h-70-px"
            style={{ transform: "translateZ(0)" }}
          >
            <svg
              className="absolute bottom-0 overflow-hidden"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
              version="1.1"
              viewBox="0 0 2560 100"
              x="0"
              y="0"
            >
              <polygon
                className="text-blueGray-200 fill-current"
                points="2560 0 2560 100 0 100"
              ></polygon>
            </svg>
          </div>
        </section>
        <section className="relative py-16 bg-blueGray-200">
          <div className="container mx-auto px-4">
            <div className="relative flex flex-col min-w-0 break-words bg-white w-full mb-6 shadow-xl rounded-lg -mt-64">
              <div className="px-6">
                <div className="flex flex-wrap justify-center">
                  <div className="w-full lg:w-3/12 px-4 lg:order-2 flex justify-center">
                    <div className="relative">
                      <img
                        alt="..."
                        src={require("assets/img/web-profile-logo.png").default}
                        className="shadow-xl rounded-full h-auto align-middle border-none absolute -m-16 -ml-20 lg:-ml-16 max-w-150-px"
                      />
                    </div>
                  </div>
                </div>
                <div className="text-center mt-24">
                  <h3 className="text-4xl font-semibold leading-normal mb-2 text-blueGray-700 mb-2">
                    TIBaLLi: Making AI Work for Internet Inclusiveness in the
                    Global South
                  </h3>
                </div>
                <div className="mt-6 border-blueGray-200 text-center">
                  <Grid
                    container
                    spacing={2}
                    columns={16}
                    className="flex flex-wrap justify-center"
                  >
                    <Grid item xs={16} sm={16} md={8} lg={8} xl={8}>
                      <div
                        className="w-full lg:w-1/2 px-4 flex items-center"
                        style={{ margin: "auto" }}
                      >
                        <p
                          className="mb-4 text-lg leading-relaxed text-blueGray-700"
                          style={{ textAlign: "justify" }}
                        >
                          The TIBaLLi project aims to deliver a novel and
                          participatory AI method that can deal with many
                          "small" local languages in spoken form. This project
                          uses crowd-sourcing and field experimentation to
                          develop a new approach to participatory AI that is
                          especially relevant for the Global South.
                        </p>
                      </div>
                    </Grid>
                    <Grid item xs={16} sm={16} md={8} lg={8} xl={8}>
                      <div className="w-full lg:w-1/2 px-4">
                        <img
                          src={
                            require("assets/img/background-image-Ghana.jpeg")
                              .default
                          }
                          alt="Field of Ghana"
                          className="w-full"
                          style={{ width: "80%", margin: "auto" }}
                        />
                      </div>
                    </Grid>
                  </Grid>
                  <div className="text-center py-10">
                    <h5 className="text-2xl font-semibold leading-normal mb-2 text-blueGray-700 mb-2">
                      Future Applications of TIBaLLi Project:
                    </h5>
                  </div>
                  <Grid
                    container
                    spacing={2}
                    columns={16}
                    className="flex flex-wrap justify-center"
                  >
                    <Grid item xs={16} sm={16} md={8} lg={8} xl={8}>
                      <div className="w-full lg:w-1/2 px-4">
                        <img
                          src={
                            require("assets/img/background-image-Ghana2.jpeg")
                              .default
                          }
                          alt="People in Ghana"
                          className="w-full"
                          style={{ width: "80%", margin: "auto" }}
                        />
                      </div>
                    </Grid>
                    <Grid item xs={16} sm={16} md={8} lg={8} xl={8}>
                      <div
                        className="w-full lg:w-1/2 px-4 flex items-center"
                        style={{ margin: "auto" }}
                      >
                        <p
                          className="mb-4 text-lg leading-relaxed text-blueGray-700"
                          style={{ textAlign: "justify" }}
                        >
                          The TIBaLLi project will also explore new ways to
                          deliver information in speech and local languages to
                          communities beyond the current boundaries of the
                          internet. This will help bridge the digital divide in
                          low-resource environments and empower local businesses
                          and enterprises in the Global South.
                        </p>
                      </div>
                    </Grid>
                  </Grid>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
