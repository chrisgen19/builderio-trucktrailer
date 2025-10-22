"use client";
import type { RegisteredComponent } from "@builder.io/sdk-react";
import ContactForm from "./components/ContactForm";
import Counter from "./components/Counter/Counter";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Navigation from "./components/Navigation";
import ProductGrid from "./components/ProductGrid";

export const CUSTOM_COMPONENTS: RegisteredComponent[] = [
  {
    component: ContactForm,
    name: "ContactForm",
    inputs: [],
    defaultStyles: {
      marginTop: "0px",
    },
  },
  {
    component: Counter,
    name: "Counter",
    inputs: [
      {
        name: "initialCount",
        type: "number",
      },
    ],
    defaultStyles: {
      marginTop: "0px",
    },
  },
  {
    component: Footer,
    name: "Footer",
    inputs: [],
    defaultStyles: {
      marginTop: "0px",
    },
  },
  {
    component: Header,
    name: "Header",
    inputs: [],
    defaultStyles: {
      marginTop: "0px",
    },
  },
  {
    component: Hero,
    name: "Hero",
    inputs: [],
    defaultStyles: {
      marginTop: "0px",
    },
  },
  {
    component: Navigation,
    name: "Navigation",
    inputs: [],
    defaultStyles: {
      marginTop: "0px",
    },
  },
  {
    component: ProductGrid,
    name: "ProductGrid",
    inputs: [],
    defaultStyles: {
      marginTop: "0px",
    },
  },
];
