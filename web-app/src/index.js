import React from "react";
import ReactDOM from "react-dom";
import { BrowserRouter, Route, Switch, Redirect } from "react-router-dom";

import "@fortawesome/fontawesome-free/css/all.min.css";
import "assets/styles/tailwind.css";

import Home from "views/RecordWords";
import AboutUs from "views/AboutUs";
import PrivacyPolicyPage from "views/PrivacyPolicyPage";

ReactDOM.render(
  <BrowserRouter>
    <Switch>
      <Route path="/PrivacyPolicyPage" exact component={PrivacyPolicyPage} />
      <Route path="/about-us" exact component={AboutUs} />
      <Route path="/" exact component={Home} />
      {/* add redirect for first page */}
      <Redirect from="*" to="/" />
    </Switch>
  </BrowserRouter>,
  document.getElementById("root")
);
