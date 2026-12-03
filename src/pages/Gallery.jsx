import React from "react";
import GalleryGrid from "../components/GalleryGrid";

export default function Gallery() {
 return <><section className="page-hero gallery-hero"><div className="container"><p className="eyebrow light">{"MOMENTS THAT MATTER"}</p><h1>{"Our"} <em>{"Gallery."}</em></h1><p>{"A glimpse of care, connection and the brighter moments we work towards."}</p></div></section><section className="section"><div className="container"><div className="section-heading"><p className="eyebrow">{"STORIES IN PICTURES"}</p><h2>{"Every picture tells a story."}</h2><p>{"Explore moments that reflect the spirit of kindness and community."}</p></div><GalleryGrid/></div></section></>;
}
