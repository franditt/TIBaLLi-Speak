import React from "react";
import ReactDOM from "react-dom";
import { BrowserRouter, Route, Switch, Redirect } from "react-router-dom";

import "@fortawesome/fontawesome-free/css/all.min.css";
import "assets/styles/tailwind.css";

import Home from "views/RecordWords";
import AboutUs from "views/AboutUs";
import UploadRecordings from "views/Upload-Recordings";

ReactDOM.render(
  <BrowserRouter>
    <Switch>
      <Route path="/upload-recordings" exact component={UploadRecordings} />
      <Route path="/about-us" exact component={AboutUs} />
      <Route path="/" exact component={Home} />
      {/* add redirect for first page */}
      <Redirect from="*" to="/" />
    </Switch>
  </BrowserRouter>,
  document.getElementById("root")
);
