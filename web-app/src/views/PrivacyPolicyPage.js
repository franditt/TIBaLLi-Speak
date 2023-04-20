import React from "react";

import Navbar from "components/Navbars/AuthNavbar.js";
import Footer from "components/Footers/Footer.js";

export default function PrivacyPolicyPage() {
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
                    Privacy Policy
                  </h3>
                  <div className="text-sm leading-normal mt-0 mb-2 text-blueGray-400 font-bold uppercase">
                    <i className="fas fa-calendar-day mr-2 text-lg text-blueGray-400"></i>{" "}
                    Last updated: April 20, 2023
                  </div>
                </div>
                <div className="  text-center">
                  <div className="flex flex-wrap justify-center mb-12">
                    <div className="w-full lg:w-9/12 px-4">
                      <p className="mb-4 text-lg leading-relaxed text-blueGray-700">
                        This Privacy Policy describes our policies and
                        procedures on the collection, use and disclosure of your
                        information when you use the service and tells you about
                        your privacy rights and how the law protects you. We use
                        your personal data to provide and improve the service.
                        By using the service, you agree to the collection and
                        use of information in accordance with this Privacy
                        Policy.
                      </p>
                    </div>
                  </div>
                  <div className="py-10 flex flex-wrap justify-center border-t border-blueGray-200">
                    <div className="w-full lg:w-9/12 px-4 ">
                      <a name="termsAndConditions"></a>
                      <h3 className="text-xl font-semibold leading-normal mb-2 text-blueGray-700 mb-2">
                        Terms and Conditions:{" "}
                      </h3>
                      <p className="mb-4 text-lg leading-relaxed text-blueGray-700 justified-text">
                        Thank you for using our crowdsourcing app. By accessing
                        or using the app, you agree to be bound by the following
                        terms and conditions:
                      </p>
                      <p className="mb-4 text-lg leading-relaxed text-blueGray-700 justified-text">
                        <span style={{ fontWeight: "bold" }}>
                          User Conduct:
                        </span>{" "}
                        You agree to use the app only for lawful purposes and in
                        accordance with these terms and conditions. You are
                        solely responsible for any content you contribute to the
                        app and for any consequences thereof.
                      </p>
                      <p className="mb-4 text-lg leading-relaxed text-blueGray-700 justified-text">
                        <span style={{ fontWeight: "bold" }}>
                          Intellectual Property:
                        </span>{" "}
                        You acknowledge that the app and its contents, including
                        but not limited to text, graphics, logos, images, and
                        software, are protected by copyright, trademark, and
                        other intellectual property laws. You agree not to
                        reproduce, distribute, or otherwise use any content from
                        the app without our prior written consent.
                      </p>
                      <p className="mb-4 text-lg leading-relaxed text-blueGray-700 justified-text">
                        <span style={{ fontWeight: "bold" }}>Privacy:</span> We
                        take your privacy seriously and have implemented
                        measures to protect your personal information. By using
                        the app, you agree to our Privacy Policy, which is
                        incorporated into these terms and conditions.
                      </p>
                      <p className="mb-4 text-lg leading-relaxed text-blueGray-700 justified-text">
                        <span style={{ fontWeight: "bold" }}>Disclaimers:</span>{" "}
                        The app and its contents are provided on an "as is" and
                        "as available" basis, without warranties of any kind,
                        express or implied. We do not warrant that the app will
                        be uninterrupted or error-free, nor do we make any
                        representations regarding the accuracy or completeness
                        of any content or information provided through the app.
                      </p>
                      <p className="mb-4 text-lg leading-relaxed text-blueGray-700 justified-text">
                        <span style={{ fontWeight: "bold" }}>
                          Limitation of Liability:
                        </span>{" "}
                        In no event shall we be liable for any direct, indirect,
                        incidental, special, or consequential damages arising
                        out of or in connection with your use of the app or the
                        contents thereof.
                      </p>
                      <p className="mb-4 text-lg leading-relaxed text-blueGray-700 justified-text">
                        <span style={{ fontWeight: "bold" }}>
                          Modifications:
                        </span>{" "}
                        We reserve the right to modify these terms and
                        conditions at any time, without prior notice. Your
                        continued use of the app after any such modifications
                        shall constitute your acceptance of the modified terms
                        and conditions.
                      </p>
                      <p className="mb-4 text-lg leading-relaxed text-blueGray-700 justified-text">
                        If you have any questions or concerns about these terms
                        and conditions, please contact us at
                        <a
                          href="mailto:tiballi.project@gmail.com"
                          style={{
                            paddingLeft: "10px",
                          }}
                        >
                          tiballi.project@gmail.com
                        </a>
                        .s
                      </p>
                    </div>
                  </div>
                  <div className="py-10 flex flex-wrap justify-center border-t border-blueGray-200">
                    <div className="w-full lg:w-9/12 px-4 ">
                      <a name="mitLicense"></a>
                      <h3 className="text-xl font-semibold leading-normal mb-2 text-blueGray-700 mb-2">
                        MIT License
                      </h3>
                      <p className="mb-4 text-lg leading-relaxed text-blueGray-700 justified-text">
                        Copyright (c) 2023 W4RA:
                      </p>
                      <p className="mb-4 text-lg leading-relaxed text-blueGray-700 justified-text">
                        Permission is hereby granted, free of charge, to any
                        person obtaining a copy of this system and associated
                        documentation files, to deal in the system without
                        restriction, including without limitation the rights to
                        use, copy, modify, merge, publish, distribute,
                        sublicense, and/or sell copies of the system, and to
                        permit persons to whom the system is furnished to do so,
                        subject to the following conditions: The above copyright
                        notice and this permission notice shall be included in
                        all copies or substantial portions of the system.
                      </p>{" "}
                      <p className="mb-4 text-lg leading-relaxed text-blueGray-700 justified-text">
                        The system is provided "as is", without warranty of any
                        kind, express or implied, including but not limited to
                        the warranties of merchantability, fitness for a
                        particular purpose and noninfringement. In no event
                        shall the authors or copyright holders be liable for any
                        claim, damages or other liability, whether in an action
                        of contract, tort or otherwise, arising from, out of or
                        in connection with the system or the use or other
                        dealings in the system.
                      </p>
                    </div>
                  </div>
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
