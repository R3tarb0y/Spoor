import React from "react";
import Navigation from "./Navigation.jsx";
import Cover from "./Cover.jsx";
import Release from "./Release.jsx";
import Soundcheck from "./Soundcheck.jsx";
import Members from "./Members.jsx";
import Teasers from "./Teasers.jsx";
import Community from "./Community.jsx";
import Manifesto from "./Manifesto.jsx";
import Contact from "./Contact.jsx";
import MerchPreview from "./MerchPreview.jsx";
import Gallery from "./Gallery.jsx";
import Footer from "./Footer.jsx";
import Profile from "./Profile.jsx";

import Lightbox from "./Lightbox.jsx";
import Press from "./Press.jsx";
export default function Encore(){return <>
<Navigation/><main id="top"><div id="page-home" className="page-view"><Cover/><Release/><Soundcheck/><Members/><Teasers/><Community/><Manifesto/><Contact/></div><MerchPreview/><Gallery/></main><Footer/><Profile/><Lightbox/><Press/></>}
