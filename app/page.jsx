"use client";

import { useState, useRef, useEffect } from "react";

// ─── Products (dropdown data — add more items here later) ────────────────────

const products = [
  { id: "ad-1", label: "AD-1" },
];

// ─── Expansion module data ───────────────────────────────────────────────────

const modules = [
  {
    id: "air-purifier",
    title: "Air purifier expansion module",
    tags: ["Tools", "New arrival"],
    cardImage:
      "/images/03-expansion-modules/air-purifier/03-expansion-modules:air-purifier:air-purifier-card-render.png",
    mainImage:
      "/images/03-expansion-modules/air-purifier/air-purifier-main-exploded-line.png",
    introDescription:
      "The Air Purifier Expansion Module transforms AD-1 into a desktop air purifier. Remove the heating module, align the magnetic snap-fit clips with the main body, and attach the filter module to complete the installation.",
    compatibility:
      "This module is designed to work with the OPENFORM LAB AD-1 core system. It uses the same magnetic snap-fit structure and shared component logic, allowing the product family to remain open, reconfigurable, and easy to understand.",
    installationNotes:
      "No additional tools are required. Users can remove the previous module, align the magnetic clips, and attach the new expansion module directly to the main body. The process is intended to be intuitive and reversible.",
    whyThisMatters:
      "Each expansion module demonstrates how one core product can take on multiple domestic roles. Rather than treating products as fixed black boxes, OPENFORM LAB proposes a system where components, functions, and relationships remain visible and understandable.",
    sharedInterface:
      "Like all OPENFORM LAB modules, this expansion kit follows a shared interface logic. The same structural language, attachment method, and component system make it possible to move between products without starting from scratch.",
    metadata: [
      { label: "Type", value: "Expansion Module" },
      { label: "System", value: "AD-1" },
      { label: "Connection", value: "Magnetic Snap-fit" },
      { label: "Assembly", value: "Tool-free" },
    ],
  },
  {
    id: "vacuum-cleaner",
    title: "Handheld vacuum cleaner expansion module",
    tags: ["Tools", "New arrival"],
    cardImage:
      "/images/03-expansion-modules/vacuum-cleaner/03-expansion-modules:vacuum-cleaner:vacuum-card-render.png",
    mainImage:
      "/images/03-expansion-modules/vacuum-cleaner/vacuum-cleaner-main-exploded-line.png",
    introDescription:
      "The Handheld Vacuum Cleaner Expansion Module reconfigures AD-1 into a compact cleaning tool. By reversing the fan direction, attaching the vacuum nozzle, and rotating the handle into the correct angle, the same airflow core can be used for suction instead of drying.",
    compatibility:
      "This module is designed for the AD-1 core system. It uses the same fan module, control board, handle structure, and magnetic snap-fit interface, allowing the product to shift from airflow output to suction without replacing the entire device.",
    installationNotes:
      "No soldering or circuit modification is required. Users remove the front module, reverse the fan direction as indicated, attach the vacuum expansion module, and rotate the handle into vacuum mode. The process is designed to be simple, reversible, and easy to understand.",
    whyThisMatters:
      "The vacuum module shows how one product can move beyond a single fixed function. Instead of buying another sealed appliance, users can reconfigure the same core components into a new domestic tool.",
    sharedInterface:
      "Like other OPENFORM LAB modules, this expansion kit follows the shared magnetic attachment system. The same connection logic helps users understand how airflow direction, module position, and product function are related.",
    metadata: [
      { label: "Type", value: "Expansion Module" },
      { label: "System", value: "AD-1" },
      { label: "Mode", value: "Suction" },
      { label: "Assembly", value: "Fan direction reversed" },
    ],
  },
  {
    id: "nozzle-1",
    title: "Nozzle 1",
    tags: ["Accessory", "Airflow"],
    cardImage:
      "/images/03-expansion-modules/nozzle-1/03-expansion-modules:nozzle:nozzle-1-render.png",
    mainImage:
      "/images/03-expansion-modules/nozzle-1/nozzle-1-main-exploded-line.png",
    introDescription:
      "Nozzle 1 is a directed airflow attachment for AD-1. It narrows and guides the airflow, allowing users to understand how a simple front module can change the behaviour and feeling of the same airflow core.",
    compatibility:
      "Nozzle 1 is compatible with the AD-1 main body and uses the same magnetic snap-fit structure as the heating and expansion modules. It can be attached and removed without tools.",
    installationNotes:
      "Align the nozzle with the front airflow opening and attach it using the magnetic snap-fit interface. The module is designed to be quickly removed, replaced, or exchanged with other nozzle types.",
    whyThisMatters:
      "A nozzle may seem like a small part, but it changes how the product behaves. By making this part removable, AD-1 allows users to see how airflow is shaped through form, not hidden electronics.",
    sharedInterface:
      "Nozzle 1 follows the same structural language as the wider OPENFORM LAB system. The consistent attachment method makes the product easier to understand, adapt, and expand.",
    metadata: [
      { label: "Type", value: "Airflow Accessory" },
      { label: "System", value: "AD-1" },
      { label: "Connection", value: "Magnetic Snap-fit" },
      { label: "Function", value: "Directed airflow" },
    ],
  },
  {
    id: "nozzle-2",
    title: "Nozzle 2",
    tags: ["Accessory", "Airflow"],
    cardImage:
      "/images/03-expansion-modules/nozzle-2/03-expansion-modules:nozzle:nozzle-2-render.png",
    mainImage:
      "/images/03-expansion-modules/nozzle-2/nozzle-2-main-exploded-line.png",
    introDescription:
      "Nozzle 2 is a wide airflow attachment for AD-1. Compared with Nozzle 1, it spreads the airflow across a broader area, demonstrating how different module geometries can create different user experiences from the same core device.",
    compatibility:
      "Nozzle 2 works with the AD-1 core body and shares the same magnetic snap-fit interface. It can be used as an alternative front attachment within the OPENFORM LAB airflow system.",
    installationNotes:
      "Remove the current front attachment, align Nozzle 2 with the magnetic interface, and attach it to the main body. The module can be exchanged with other nozzles or expansion modules without damaging the product.",
    whyThisMatters:
      "Nozzle 2 shows that product behaviour is not only defined by electronics. Physical form, airflow path, and attachment geometry all shape how a product performs and how users understand it.",
    sharedInterface:
      "By using the same connection language, Nozzle 2 remains part of the OPENFORM LAB modular system. It allows users to compare, replace, and understand different airflow behaviours through direct interaction.",
    metadata: [
      { label: "Type", value: "Airflow Accessory" },
      { label: "System", value: "AD-1" },
      { label: "Connection", value: "Magnetic Snap-fit" },
      { label: "Function", value: "Wide airflow" },
    ],
  },
];

const infoKeys = [
  { key: "compatibility", label: "Compatibility" },
  { key: "installationNotes", label: "Installation Notes" },
  { key: "whyThisMatters", label: "Why this matters" },
  { key: "sharedInterface", label: "Shared Interface" },
];

// ─── Library module data ──────────────────────────────────────────────────────

const libraryCategories = ["All", "Interface", "Structure", "Core", "Motion", "Heat", "Control", "Feedback", "Airflow", "Expansion"];

const libraryModules = [
  {
    id: "snap-fit-connector",
    name: "Structural snap-fit connector",
    category: "Structure / Interface",
    image: "/images/04-core-modules/connector-system.png",
    shortDescription:
      "A shared external connection structure that allows modules to attach, align, and detach without damaging the product.",
    longDescription:
      "The structural snap-fit connector provides the physical interface between the AD-1 core body and its expansion modules. It uses a magnetic alignment system to ensure consistent positioning, and a snap-fit locking mechanism that holds modules securely during use while remaining easy to release by hand.",
    role:
      "Provides the shared attachment point that makes the OPENFORM LAB modular system physically possible. Every expansion module and nozzle relies on this interface.",
    userInteraction:
      "Users can attach and detach modules by aligning and pressing, then pulling to release. No tools, screws, or force are required.",
    metadata: [
      { label: "Type", value: "Structural Interface" },
      { label: "Assembly", value: "Tool-free" },
      { label: "Method", value: "Snap-fit" },
      { label: "User Access", value: "Yes" },
    ],
  },
  {
    id: "terminal-connector",
    name: "Plug-in terminal connector",
    category: "Interface / Electrical",
    image: "/images/04-core-modules/terminal-connector-system.png",
    shortDescription:
      "A visible non-soldered terminal system that allows users to connect modules without permanent wiring or hidden solder joints.",
    longDescription:
      "The plug-in terminal connector makes electrical connections visible and accessible. Unlike traditional PCB soldering or hidden wiring, each module connects through clearly colour-coded plug-in terminals. Users can trace which part is responsible for power, signal, and feedback without needing to understand circuit diagrams.",
    role:
      "Provides the electrical backbone of the OPENFORM LAB system. Enables modules to communicate and share power without hidden or permanent connections.",
    userInteraction:
      "Terminals are inserted and removed by hand. Colour coding guides users to understand functional zones: yellow for switch, blue for fan, green for RGB, and orange for heat.",
    metadata: [
      { label: "Type", value: "Electrical Interface" },
      { label: "Connection", value: "Plug-in" },
      { label: "Soldering", value: "No" },
      { label: "User Access", value: "Guided" },
    ],
  },
  {
    id: "fan-module",
    name: "Fan module",
    category: "Motion / Airflow",
    image: "/images/04-core-modules/fan-module.png",
    shortDescription:
      "The airflow core of the system. It can support drying, suction, and air movement when combined with different expansion modules.",
    longDescription:
      "The fan module is the motion centre of AD-1. It drives airflow in both directions, enabling the product to function as a hair dryer, air purifier, or vacuum cleaner depending on how it is configured. The module is mounted on a reversible axis and connected through the plug-in terminal system.",
    role:
      "Generates and reverses airflow to support different product configurations. Central to the AD-1 expansion logic.",
    userInteraction:
      "Users can reverse the fan direction as part of the vacuum reconfiguration process. The module is visible and its function is traceable through the product structure.",
    metadata: [
      { label: "Type", value: "Core Module" },
      { label: "Function", value: "Airflow" },
      { label: "Reusable", value: "Yes" },
      { label: "Direction", value: "Reversible" },
    ],
  },
  {
    id: "heating-module",
    name: "Heating module",
    category: "Heat / Energy",
    image: "/images/04-core-modules/heating-module.png",
    shortDescription:
      "A removable heating unit that forms the warm-air pathway when attached to the AD-1 core system.",
    longDescription:
      "The heating module converts electrical energy into thermal output. When attached to the AD-1 body with the fan active, it produces warm airflow for drying. When removed, the same fan module can be used for neutral air or vacuum functions. The heating element is visible and replaceable, although user repair is not recommended for safety reasons.",
    role:
      "Provides the heat function in the AD-1 system. Its removal is part of the expansion module installation process.",
    userInteraction:
      "Users remove the heating module as part of installing air purifier or vacuum expansion kits. The module can be stored and reattached without tools.",
    metadata: [
      { label: "Type", value: "Functional Module" },
      { label: "Function", value: "Heat" },
      { label: "Removable", value: "Yes" },
      { label: "User Repair", value: "No" },
    ],
  },
  {
    id: "pcb-module",
    name: "PCB module",
    category: "Control",
    image: "/images/04-core-modules/pcb-module.png",
    shortDescription:
      "The control board that manages input, output, power behaviour, and communication between functional modules.",
    longDescription:
      "The PCB module is the decision centre of AD-1. It manages the relationship between user commands from the switch, power from the USB-C input, and output signals to the fan and heating module. By making the PCB a visible and plug-in component, OPENFORM LAB encourages users to understand what a control board does rather than treating it as a hidden black box.",
    role:
      "Coordinates all functional modules. Routes power and signal between input, motion, heat, and feedback components.",
    userInteraction:
      "The PCB is user-visible through the open structure of AD-1. Its connections can be traced visually. It is not intended for user modification but supports educational transparency.",
    metadata: [
      { label: "Type", value: "Control Module" },
      { label: "Function", value: "Logic" },
      { label: "Access", value: "User-visible" },
      { label: "Connector", value: "Plug-in" },
    ],
  },
  {
    id: "switch-module",
    name: "Switch module",
    category: "Control / User Input",
    image: "/images/04-core-modules/switch-module.png",
    shortDescription:
      "A user command module that makes control visible and replaceable within the product system.",
    longDescription:
      "The switch module translates physical user interaction into electrical signals. In the OPENFORM LAB system, it is colour-coded yellow to indicate its role as a user command interface. By making the switch a distinct, removable component, the system communicates that user control is a separable function — not fixed into the product body.",
    role:
      "Provides the user interaction point in the AD-1 control chain. Its yellow colour coding links it to the functional colour language used across the system.",
    userInteraction:
      "Users interact with the switch to control power and mode. The module is visually identifiable by colour and position within the product structure.",
    metadata: [
      { label: "Type", value: "Input Module" },
      { label: "Function", value: "User Command" },
      { label: "Connector", value: "Plug-in" },
      { label: "User Access", value: "Yes" },
    ],
  },
  {
    id: "rgb-light-module",
    name: "RGB light module",
    category: "Feedback",
    image: "/images/04-core-modules/rgb-light-module.png",
    shortDescription:
      "A visual feedback module that communicates product status, mode, and system behaviour through light.",
    longDescription:
      "The RGB light module provides real-time visual communication between the product and the user. Unlike hidden status LEDs or abstract indicators, this module is positioned to be clearly visible and is part of the modular component logic. It communicates power state, operating mode, and system feedback through colour and pulse patterns.",
    role:
      "Provides system-level feedback in the AD-1 product. Green colour coding indicates its role in the feedback and status communication layer.",
    userInteraction:
      "Users read the RGB output to understand current product state. The module is visible and its function is traceable through the product structure.",
    metadata: [
      { label: "Type", value: "Feedback Module" },
      { label: "Function", value: "Status Display" },
      { label: "Connector", value: "Plug-in" },
      { label: "Reusable", value: "Yes" },
    ],
  },
  {
    id: "air-purifier-module",
    name: "Air purifier expansion module",
    category: "Expansion / Airflow",
    image: "/images/03-expansion-modules/air-purifier/03-expansion-modules:air-purifier:air-purifier-card-render.png",
    shortDescription:
      "An official expansion module that transforms AD-1 into a desktop air purifier using the shared airflow core and magnetic snap-fit interface.",
    longDescription:
      "The Air Purifier Expansion Module extends AD-1 beyond hair drying. By removing the heating module and attaching the purifier structure, the same airflow core can be reconfigured into a desktop air purifier.",
    role:
      "Shows how one airflow core can support multiple domestic tools through shared module geometry and connection logic.",
    userInteraction:
      "Users remove the existing front module, align the magnetic clips, and attach the air purifier module without tools.",
    metadata: [
      { label: "Type", value: "Expansion Kit" },
      { label: "System", value: "AD-1" },
      { label: "Function", value: "Air purification" },
      { label: "Connection", value: "Magnetic Snap-fit" },
    ],
  },
  {
    id: "vacuum-cleaner-module",
    name: "Handheld vacuum cleaner expansion module",
    category: "Expansion / Airflow",
    image: "/images/03-expansion-modules/vacuum-cleaner/03-expansion-modules:vacuum-cleaner:vacuum-card-render.png",
    shortDescription:
      "An official expansion module that reconfigures AD-1 into a handheld vacuum cleaner by reversing the fan direction and attaching the vacuum module.",
    longDescription:
      "The Handheld Vacuum Cleaner Expansion Module turns the AD-1 airflow core into a compact cleaning tool. It demonstrates how a single product can shift function through module replacement and airflow direction.",
    role:
      "Demonstrates functional transformation within the OPENFORM LAB ecosystem.",
    userInteraction:
      "Users reverse the fan direction, attach the vacuum module, and rotate the handle into the correct angle.",
    metadata: [
      { label: "Type", value: "Expansion Kit" },
      { label: "System", value: "AD-1" },
      { label: "Function", value: "Suction" },
      { label: "Connection", value: "Magnetic Snap-fit" },
    ],
  },
  {
    id: "nozzle-1-module",
    name: "Nozzle 1",
    category: "Airflow / Accessory",
    image: "/images/03-expansion-modules/nozzle-1/03-expansion-modules:nozzle:nozzle-1-render.png",
    shortDescription:
      "A directed airflow attachment that narrows and guides the output of AD-1.",
    longDescription:
      "Nozzle 1 changes how AD-1 directs air. It allows users to understand how physical form can shape airflow behaviour without changing the electronics inside the product.",
    role:
      "Shows how small external modules can change the product experience through geometry.",
    userInteraction:
      "Users align the nozzle with the front opening and attach it using the magnetic snap-fit interface.",
    metadata: [
      { label: "Type", value: "Airflow Accessory" },
      { label: "System", value: "AD-1" },
      { label: "Function", value: "Directed airflow" },
      { label: "Connection", value: "Magnetic Snap-fit" },
    ],
  },
  {
    id: "nozzle-2-module",
    name: "Nozzle 2",
    category: "Airflow / Accessory",
    image: "/images/03-expansion-modules/nozzle-2/03-expansion-modules:nozzle:nozzle-2-render.png",
    shortDescription:
      "A wide airflow attachment that spreads air across a broader area.",
    longDescription:
      "Nozzle 2 creates a broader airflow experience from the same AD-1 core. It demonstrates how different outlet geometries can create different product behaviours.",
    role:
      "Makes airflow behaviour visible and comparable through interchangeable front modules.",
    userInteraction:
      "Users remove the current nozzle and attach Nozzle 2 through the same magnetic interface.",
    metadata: [
      { label: "Type", value: "Airflow Accessory" },
      { label: "System", value: "AD-1" },
      { label: "Function", value: "Wide airflow" },
      { label: "Connection", value: "Magnetic Snap-fit" },
    ],
  },
];

// ─── Search index ─────────────────────────────────────────────────────────────

const searchIndex = [
  {
    id: "si-product-ad1",
    title: "AD-1",
    category: "Product",
    description: "A modular airflow product designed to be opened, understood, and reconfigured.",
    page: "product-ad1",
    moduleId: null,
  },
  {
    id: "si-air-purifier",
    title: "Air purifier expansion module",
    category: "Expansion Module",
    description: "Transforms AD-1 into a desktop air purifier using the shared airflow core.",
    page: "expansion-modules",
    moduleId: "air-purifier",
  },
  {
    id: "si-vacuum",
    title: "Handheld vacuum cleaner expansion module",
    category: "Expansion Module",
    description: "Reconfigures AD-1 into a compact handheld vacuum cleaner.",
    page: "expansion-modules",
    moduleId: "vacuum-cleaner",
  },
  {
    id: "si-nozzle-1",
    title: "Nozzle 1",
    category: "Expansion Module",
    description: "A directed airflow attachment that narrows and guides the output of AD-1.",
    page: "expansion-modules",
    moduleId: "nozzle-1",
  },
  {
    id: "si-nozzle-2",
    title: "Nozzle 2",
    category: "Expansion Module",
    description: "A wide airflow attachment that spreads air across a broader area.",
    page: "expansion-modules",
    moduleId: "nozzle-2",
  },
  {
    id: "si-snap-fit",
    title: "Structural snap-fit connector",
    category: "Library — Structure / Interface",
    description: "Allows modules to attach, align, and detach without tools or damage.",
    page: "library",
    moduleId: null,
  },
  {
    id: "si-terminal",
    title: "Plug-in terminal connector",
    category: "Library — Interface / Electrical",
    description: "A visible non-soldered terminal system for module connections.",
    page: "library",
    moduleId: null,
  },
  {
    id: "si-fan",
    title: "Fan module",
    category: "Library — Motion / Airflow",
    description: "The airflow core of the system. Supports drying, suction, and air movement.",
    page: "library",
    moduleId: null,
  },
  {
    id: "si-heating",
    title: "Heating module",
    category: "Library — Heat / Energy",
    description: "A removable heating unit forming the warm-air pathway in AD-1.",
    page: "library",
    moduleId: null,
  },
  {
    id: "si-pcb",
    title: "PCB module",
    category: "Library — Control",
    description: "The control board managing input, output, and module communication.",
    page: "library",
    moduleId: null,
  },
  {
    id: "si-switch",
    title: "Switch module",
    category: "Library — Control / User Input",
    description: "A user command module that makes control visible and replaceable.",
    page: "library",
    moduleId: null,
  },
  {
    id: "si-rgb",
    title: "RGB light module",
    category: "Library — Feedback",
    description: "A visual feedback module communicating product status through light.",
    page: "library",
    moduleId: null,
  },
  {
    id: "si-story",
    title: "OPENFORM LAB Story",
    category: "Story",
    description: "The concept and philosophy behind OPENFORM LAB.",
    page: "story",
    moduleId: null,
  },
];

const defaultSearchSuggestions = searchIndex.filter((i) =>
  ["si-product-ad1", "si-air-purifier", "si-terminal", "si-fan"].includes(i.id)
);

// ─── AD-1 product page data ───────────────────────────────────────────────────

const heroMetadata = [
  { label: "Type", value: "Modular Airflow Product" },
  { label: "System", value: "OPENFORM LAB" },
  { label: "Power", value: "USB-C PD" },
  { label: "Interface", value: "Magnetic Snap-fit" },
  { label: "Assembly", value: "User-accessible" },
];

const colorLegend = [
  { color: "#D4A820", meaning: "Yellow — Switch / user command" },
  { color: "#4A82C4", meaning: "Blue — Fan / motion output" },
  { color: "#52A052", meaning: "Green — RGB light / system feedback" },
  { color: "#D46C28", meaning: "Orange — Heat / energy path" },
];

const explodedLabels = [
  "Nozzle",
  "Heating module",
  "Fan module",
  "PCB",
  "Switch",
  "USB-C PD input",
  "Shell structure",
];

// ─── Shared icon components ───────────────────────────────────────────────────

function SearchIcon() {
  return (
    <svg
      className="nav-icon"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="7.25" />
      <path d="m16.25 16.25 4.25 4.25" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg
      className="nav-icon"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="8" cy="21" r="1" />
      <circle cx="19" cy="21" r="1" />
      <path d="M2.05 2.05h2l2.65 12.4a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.95-1.55l1.35-7.05H5.1" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <span className="plus-icon" aria-hidden="true">
      <span />
    </span>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ width: "13px", height: "13px", display: "block" }}
    >
      <path d="M4 10.5l4.5 4.5 7.5-9" />
    </svg>
  );
}

// ─── Metadata chips (shared between pages) ───────────────────────────────────

function MetadataChips({ items }) {
  return (
    <div className="metadata-chips">
      {items.map((chip) => (
        <span className="metadata-chip" key={chip.label}>
          <span className="metadata-chip-label">{chip.label}</span>
          <span className="metadata-chip-value">{chip.value}</span>
        </span>
      ))}
    </div>
  );
}

// ─── AD-1 product page ────────────────────────────────────────────────────────

function ProductAD1Page({ onGoToExpansion, onAddToCart, cartItems, onNavigate }) {
  const ad1CartItem = {
    id: "product-ad1",
    name: "AD-1",
    category: "Product",
    shortDescription: "A modular airflow product designed to be opened, understood, and reconfigured.",
  };
  const isAdded = cartItems?.some((i) => i.id === "product-ad1");
  return (
    <div className="product-page">

      {/* 1. Hero */}
      <section className="product-hero">
        <div className="product-hero-text">
          <p className="product-section-label">Product</p>
          <h1 className="product-title ad1-title">ad-1</h1>
          <p className="product-subtitle">
            A modular airflow product designed to be opened, understood, and reconfigured.
          </p>
          <MetadataChips items={heroMetadata} />
          <p className="product-description">
            AD-1 is the first product in the OPENFORM LAB system. It begins as a modular hair
            dryer, but its structure can be opened, read, and adapted through shared modules
            and expansion kits.
          </p>
          <AddToListButton item={ad1CartItem} onAdd={onAddToCart} isAdded={isAdded} />
        </div>
        <div className="product-hero-image">
          <img
            src="/images/02-product-ad1/ad1-main-side-view-render.png"
            alt="AD-1 product side view"
            className="product-image"
          />
        </div>
      </section>

      {/* 2. Philosophy */}
      <section className="product-section">
        <div className="product-section-inner product-section-inner--text">
          <p className="product-section-label">Concept</p>
          <h2 className="product-section-title">
            Not a black box. A readable product system.
          </h2>
          <p className="product-section-text">
            AD-1 is not designed to turn a hair dryer into a complicated engineering kit.
            Instead, it presents the parts that are usually hidden in a clearer and more
            accessible way. Through disassembly and assembly, users can begin to understand
            how structure, airflow, heat, control, and connection work together.
          </p>
        </div>
      </section>

      {/* 3. Exploded View — image left, text right */}
      <section className="product-section product-section--split">
        <div className="product-section-image-wrap">
          <img
            src="/images/02-product-ad1/ad1-exploded-side-view.png"
            alt="AD-1 exploded side view"
            className="product-image product-image--large"
          />
        </div>
        <div className="product-section-content">
          <p className="product-section-label">Structure</p>
          <h2 className="product-section-title">Designed to be opened.</h2>
          <p className="product-section-text">
            The product is organised into clear functional modules. The shell, nozzle, fan
            module, heating module, PCB, switch, and interface system are arranged so that
            users can see how the product is built, without needing to understand every
            technical detail.
          </p>
          <ul className="module-label-list" aria-label="Module components">
            {explodedLabels.map((label) => (
              <li key={label} className="module-label-item">{label}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Connection System — text left, image right */}
      <section className="product-section product-section--split">
        <div className="product-section-content">
          <p className="product-section-label">Connectors</p>
          <h2 className="product-section-title">
            The connector is part of the interface.
          </h2>
          <p className="product-section-text">
            AD-1 uses visible, non-soldered, plug-in connections. Different colours indicate
            different functional zones, helping users understand which parts are responsible
            for command, motion, feedback, and energy flow. In this system, a connector is
            not only an engineering component. It is also an interface for understanding.
          </p>
          <ul className="color-legend" aria-label="Functional colour system">
            {colorLegend.map((item) => (
              <li key={item.meaning} className="color-legend-item">
                <span
                  className="color-legend-dot"
                  style={{ background: item.color }}
                  aria-hidden="true"
                />
                <span className="color-legend-text">{item.meaning}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="product-section-image-wrap">
          <img
            src="/images/04-core-modules/terminal-connector-system.png"
            alt="Plug-in terminal connector system"
            className="product-image"
          />
        </div>
      </section>

      {/* 5. Magnetic Assembly — image left, text right */}
      <section className="product-section product-section--split">
        <div className="product-section-image-wrap">
          <img
            src="/images/05-technical-drawings/ad1-main-side-view-line.png"
            alt="AD-1 technical side view line drawing"
            className="product-image product-image--line"
          />
        </div>
        <div className="product-section-content">
          <p className="product-section-label">Assembly</p>
          <h2 className="product-section-title">Attach. Remove. Reconfigure.</h2>
          <p className="product-section-text">
            The nozzle and heating module use magnetic snap-fit connections, allowing users
            to attach, remove, and replace modules without damaging the product or using
            complex tools. The action is designed to feel simple, repeatable, and intentional.
          </p>
        </div>
      </section>

      {/* 6. Expansion Ecosystem */}
      <section className="product-section product-section--ecosystem">
        <div className="product-section-inner">
          <p className="product-section-label">System</p>
          <h2 className="product-section-title">
            One airflow core. Multiple domestic tools.
          </h2>
          <p className="product-section-text">
            AD-1 is not only a hair dryer. Through official expansion kits, the same airflow
            core can be reconfigured into a handheld vacuum cleaner or a desktop air purifier.
            The product becomes an open and adaptable system rather than a fixed object.
          </p>
          <button className="product-cta" onClick={onGoToExpansion}>
            Explore Expansion Modules
          </button>
        </div>
      </section>

      {/* 7. Closing */}
      <section className="product-section product-section--closing">
        <div className="product-section-inner">
          <h2 className="product-section-title product-section-title--large">
            Built to be opened. Designed to be understood.
          </h2>
          <p className="product-section-text">
            OPENFORM LAB is not trying to make technology simpler by hiding its complexity.
            Instead, it makes technology understandable by opening it up. AD-1 is the first
            step towards a domestic product system that respects users as people who can
            understand, maintain, and participate in the technologies they live with.
          </p>
        </div>
      </section>

      <SiteFooter onNavigate={onNavigate} />

    </div>
  );
}

// ─── Library page ────────────────────────────────────────────────────────────

function LibraryPage({ onAddToCart, cartItems, onNavigate }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedModule, setSelectedModule] = useState(null);

  function makeLibCartItem(mod) {
    return { id: mod.id, name: mod.name, category: mod.category, shortDescription: mod.shortDescription };
  }

  const filtered =
    activeCategory === "All"
      ? libraryModules
      : libraryModules.filter((m) => m.category.includes(activeCategory));

  function toggleModule(mod) {
    setSelectedModule(selectedModule?.id === mod.id ? null : mod);
  }

  return (
    <div className="library-page">

      {/* 1. Hero */}
      <section className="library-hero">
        <div className="library-hero-inner">
          <p className="product-section-label">Library</p>
          <h1 className="library-title">
            A shared component library for open domestic electronics.
          </h1>
          <p className="library-description">
            The OPENFORM LAB library collects the reusable modules, interfaces, and
            connection systems behind AD-1. Each part is designed to make the product
            easier to assemble, understand, maintain, and reconfigure.
          </p>
        </div>
      </section>

      {/* 2. Filter bar */}
      <div className="library-filter-bar">
        <div className="library-filter-inner">
          {libraryCategories.map((cat) => (
            <button
              key={cat}
              className={`lib-filter-btn${activeCategory === cat ? " active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 3. Cards grid + detail panel wrapper */}
      <div className={`library-content${selectedModule ? " library-content--panel-open" : ""}`}>
        <section className="library-grid-section">
          {filtered.length === 0 && (
            <p className="library-empty">No modules in this category yet.</p>
          )}
          <div className="library-grid" key={activeCategory}>
            {filtered.map((mod) => (
              <article
                key={mod.id}
                className={`lib-card${selectedModule?.id === mod.id ? " lib-card--active" : ""}`}
                onClick={() => toggleModule(mod)}
                tabIndex={0}
                role="button"
                aria-pressed={selectedModule?.id === mod.id}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleModule(mod);
                  }
                }}
              >
                <div className="lib-card-image">
                  <img src={mod.image} alt="" />
                </div>
                <div className="lib-card-body">
                  <span className="lib-card-category">{mod.category}</span>
                  <h3 className="lib-card-name">{mod.name}</h3>
                  <p className="lib-card-desc">{mod.shortDescription}</p>
                  <MetadataChips items={mod.metadata} />
                  <AddToListButton
                    item={makeLibCartItem(mod)}
                    onAdd={onAddToCart}
                    isAdded={cartItems?.some((i) => i.id === mod.id)}
                  />
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 4. Detail panel */}
        {selectedModule && (
          <aside className="lib-detail-panel">
            <div className="lib-detail-header">
              <span className="lib-detail-header-label">Component detail</span>
              <button
                className="lib-detail-close"
                onClick={() => setSelectedModule(null)}
                aria-label="Close detail panel"
              >
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                  <path d="M3 3l10 10M13 3L3 13" />
                </svg>
              </button>
            </div>
            <div className="lib-detail-body">
              <div className="lib-detail-image">
                <img src={selectedModule.image} alt={selectedModule.name} />
              </div>
              <span className="lib-card-category lib-detail-category">
                {selectedModule.category}
              </span>
              <h2 className="lib-detail-name">{selectedModule.name}</h2>
              <MetadataChips items={selectedModule.metadata} />
              <AddToListButton
                item={makeLibCartItem(selectedModule)}
                onAdd={onAddToCart}
                isAdded={cartItems?.some((i) => i.id === selectedModule.id)}
              />
              <p className="lib-detail-desc">{selectedModule.longDescription}</p>
              <div className="lib-detail-section">
                <p className="lib-detail-section-label">Role in the system</p>
                <p className="lib-detail-section-text">{selectedModule.role}</p>
              </div>
              <div className="lib-detail-section">
                <p className="lib-detail-section-label">User interaction</p>
                <p className="lib-detail-section-text">{selectedModule.userInteraction}</p>
              </div>
            </div>
          </aside>
        )}
      </div>

      {/* 5. Closing */}
      <section className="library-closing">
        <div className="library-closing-inner">
          <h2 className="library-closing-title">
            Not separate parts, but a shared system.
          </h2>
          <p className="library-closing-text">
            The library shows how OPENFORM LAB treats components as reusable elements
            within a larger product ecosystem. A motor, connector, switch, or light does
            not belong to only one product. It can be understood, replaced, and
            reinterpreted across different domestic scenarios.
          </p>
        </div>
      </section>

      <SiteFooter onNavigate={onNavigate} />

    </div>
  );
}

// ─── Story page ──────────────────────────────────────────────────────────────

const storySections = [
  {
    id: "opening",
    label: "Story",
    title: "We do not build black boxes. We build understanding.",
    isHero: true,
    paragraphs: [
      "OPENFORM LAB is a design system for domestic electronics built around openness, participation, and understanding.",
      "Most everyday products are designed to be used, replaced, and forgotten. OPENFORM LAB asks whether they could also be opened, read, repaired, and reconfigured.",
    ],
  },
  {
    id: "question",
    label: null,
    title: "When was the last time you opened an electronic product?",
    paragraphs: [
      "Many of the objects closest to us remain strangely distant. We press their buttons, follow their signals, and depend on their functions, yet rarely understand what happens inside.",
      "This distance is not only technical. It is designed.",
    ],
  },
  {
    id: "problem",
    label: "Problem",
    title: "Users are not incapable. They are rarely invited.",
    paragraphs: [
      "Consumer electronics often treat people as operators rather than participants. Smooth shells, hidden fasteners, permanent connections, and sealed assemblies make products efficient and complete, but also difficult to understand.",
      "The result is a relationship where users are allowed to consume technology, but not to participate in it.",
    ],
  },
  {
    id: "philosophy",
    label: "Philosophy",
    title: "Opening is not failure. It is a form of access.",
    paragraphs: [
      "OPENFORM LAB treats opening, assembling, and disassembling as part of the product experience.",
      "Disassembly does not have to appear only at the end of a product's life, during repair, recycling, or disposal. It can also happen at the beginning — as a way to build curiosity, confidence, and responsibility.",
    ],
  },
  {
    id: "system",
    label: "System",
    title: "Products as readable systems.",
    paragraphs: [
      "OPENFORM LAB explores a modular approach to domestic electronics. Components, connectors, structures, and interfaces are designed to be visible, replaceable, and understandable.",
      "A product is not treated as one sealed object, but as a system of relationships: between energy and movement, command and response, structure and behaviour, user and technology.",
    ],
  },
  {
    id: "relationship",
    label: "Relationship",
    title: "From passive use to active understanding.",
    paragraphs: [
      "The aim is not to turn every user into an engineer. Instead, OPENFORM LAB gives users the possibility to understand the products they live with.",
      "A more open product does not ask users to know everything. It simply refuses to hide everything.",
    ],
  },
  {
    id: "vision",
    label: "Vision",
    title: "A more open domestic technology.",
    paragraphs: [
      "OPENFORM LAB imagines household products that can evolve over time. Instead of replacing entire objects, users can understand modules, exchange components, and reconfigure functions.",
      "This is not only a question of sustainability. It is a question of trust.",
    ],
  },
];

function StoryPage({ onNavigate }) {
  return (
    <div className="story-page">

      {storySections.map((section) => (
        <section
          key={section.id}
          className={`story-row${section.isHero ? " story-row--hero" : ""}`}
        >
          <div className="story-row-label">
            {section.label && (
              <span className="story-eyebrow">{section.label}</span>
            )}
          </div>
          <div className="story-row-body">
            {section.isHero ? (
              <h1 className="story-opening-title">{section.title}</h1>
            ) : (
              <h2 className="story-section-title">{section.title}</h2>
            )}
            {section.paragraphs.map((p, i) => (
              <p key={i} className="story-body">{p}</p>
            ))}
          </div>
        </section>
      ))}

      {/* Closing section */}
      <section className="story-closing">
        <div className="story-closing-inner">
          <h2 className="story-closing-title">
            Built to be opened. Designed to be understood.
          </h2>
          <p className="story-closing-body">
            OPENFORM LAB is an invitation to rethink the relationship between people
            and everyday technology.
          </p>
          <p className="story-closing-body">
            Not through more complexity, but through clearer structures.<br />
            Not through hidden systems, but through readable ones.<br />
            Not through treating users as passive consumers, but as people capable
            of understanding.
          </p>
          <p className="story-brand">
            OPENFORM LAB
            <span>Built to be opened. Designed to be understood.</span>
          </p>
        </div>
      </section>

      <SiteFooter onNavigate={onNavigate} />

    </div>
  );
}

// ─── Home page ────────────────────────────────────────────────────────────────

function HomeBottomSection({ onGoToLibrary }) {
  return (
    <section className="home-bottom">
      <div className="home-bottom-inner">
        <div className="home-bottom-header">
          <p className="home-bottom-label">OPENFORM LAB SYSTEM</p>
          <p className="home-bottom-statement">
            A modular domestic electronics system built around visible structures,
            shared interfaces, and user-accessible components.
          </p>
        </div>
        <div className="home-bottom-columns">
          <div className="home-bottom-col">
            <h3 className="home-bottom-col-title">Open Structure</h3>
            <p className="home-bottom-col-text">
              Products are designed to be opened, read, and understood rather
              than sealed away.
            </p>
          </div>
          <div className="home-bottom-col">
            <h3 className="home-bottom-col-title">Shared Modules</h3>
            <p className="home-bottom-col-text">
              Motors, connectors, switches, lights, and airflow parts can move
              across different product scenarios.
            </p>
          </div>
          <div className="home-bottom-col">
            <h3 className="home-bottom-col-title">Reconfigurable Use</h3>
            <p className="home-bottom-col-text">
              One core system can support multiple domestic functions through
              expansion modules.
            </p>
          </div>
        </div>
        <button className="home-bottom-link" onClick={onGoToLibrary}>
          Explore the Library →
        </button>
      </div>
    </section>
  );
}

function HomePage({ onExplore, onGoToLibrary }) {
  return (
    <div className="home-page">

      {/* Line drawing — fixed text floats above it via App-level portals */}
      <div className="home-hero-media">
        {/* Swap <img> for <video> here later without touching layout */}
        <div className="home-media home-enter-delay-2">
          <img
            src="/images/05-technical-drawings/ad1-exploded-perspective-view-line.png"
            alt="AD-1 exploded technical line drawing"
          />
        </div>
      </div>

      <HomeBottomSection onGoToLibrary={onGoToLibrary} />

    </div>
  );
}

// ─── Site footer ──────────────────────────────────────────────────────────────

function SiteFooter({ onNavigate }) {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-brand">
          <p className="site-footer-name">OPENFORM LAB</p>
          <p className="site-footer-tagline">
            Built to be opened. Designed to be understood.
          </p>
        </div>
        <nav className="site-footer-nav" aria-label="Footer navigation">
          <button className="site-footer-link" onClick={() => onNavigate("product-ad1")}>
            Product
          </button>
          <button className="site-footer-link" onClick={() => onNavigate("expansion-modules")}>
            Expansion Module
          </button>
          <button className="site-footer-link" onClick={() => onNavigate("library")}>
            Library
          </button>
          <button className="site-footer-link" onClick={() => onNavigate("story")}>
            Story
          </button>
        </nav>
      </div>
      <p className="site-footer-copy">© OPENFORM LAB</p>
    </footer>
  );
}

// ─── Add-to-list button ───────────────────────────────────────────────────────

function AddToListButton({ item, onAdd, isAdded }) {
  return (
    <button
      className={`add-to-list-btn${isAdded ? " add-to-list-btn--added" : ""}`}
      onClick={(e) => { e.stopPropagation(); if (!isAdded) onAdd(item); }}
      aria-label={isAdded ? `${item.name} added to list` : `Add ${item.name} to list`}
    >
      {isAdded ? "In list" : "+ Add to list"}
    </button>
  );
}

// ─── Search overlay ───────────────────────────────────────────────────────────

function SearchOverlay({ onClose, onNavigateTo }) {
  const [query, setQuery] = useState("");
  const [isClosing, setIsClosing] = useState(false);
  const inputRef = useRef(null);
  const closingRef = useRef(false);

  function handleClose() {
    if (closingRef.current) return;
    closingRef.current = true;
    setIsClosing(true);
  }

  useEffect(() => {
    inputRef.current?.focus();
    const handleKey = (e) => { if (e.key === "Escape") handleClose(); };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const results = query.trim().length > 0
    ? searchIndex.filter((item) =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.category.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase())
      )
    : defaultSearchSuggestions;

  return (
    <div
      className={`search-backdrop${isClosing ? " search-backdrop--closing" : ""}`}
      onClick={handleClose}
      aria-hidden="false"
    >
      <div
        className={`search-panel${isClosing ? " search-panel--closing" : ""}`}
        onClick={(e) => e.stopPropagation()}
        onAnimationEnd={(e) => {
          if (isClosing && e.animationName === "search-close") onClose();
        }}
        role="dialog"
        aria-label="Search"
      >
        <div className="search-input-wrap">
          <svg
            className="search-input-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7.25" />
            <path d="m16.25 16.25 4.25 4.25" />
          </svg>
          <input
            ref={inputRef}
            className="search-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search modules, products, interfaces..."
            aria-label="Search"
          />
          {query && (
            <button
              className="search-clear"
              onClick={() => setQuery("")}
              aria-label="Clear search"
            >
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M3 3l10 10M13 3L3 13" />
              </svg>
            </button>
          )}
        </div>
        <div className="search-results">
          {!query.trim() && (
            <p className="search-suggestions-label">Suggested</p>
          )}
          {results.length === 0 ? (
            <p className="search-empty">No matching module found.</p>
          ) : (
            results.map((item) => (
              <button
                key={item.id}
                className="search-result-item"
                onClick={() => { onNavigateTo(item); onClose(); }}
              >
                <span className="search-result-title">{item.title}</span>
                <span className="search-result-category">{item.category}</span>
                <span className="search-result-desc">{item.description}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Cart drawer ──────────────────────────────────────────────────────────────

function CartDrawer({ items, onClose, onRemoveItem, onClearAll, onGoToLibrary }) {
  const [inquiryMsg, setInquiryMsg] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const closingRef = useRef(false);

  function handleClose() {
    if (closingRef.current) return;
    closingRef.current = true;
    setIsClosing(true);
  }

  return (
    <div
      className={`cart-backdrop${isClosing ? " cart-backdrop--closing" : ""}`}
      onClick={handleClose}
    >
      <aside
        className={`cart-drawer${isClosing ? " cart-drawer--closing" : ""}`}
        onClick={(e) => e.stopPropagation()}
        onAnimationEnd={(e) => {
          if (isClosing && e.animationName === "cart-slide-out") onClose();
        }}
        aria-label="Selected modules"
      >
        <div className="cart-header">
          <div className="cart-header-text">
            <h2 className="cart-title">Selected Modules</h2>
            <p className="cart-subtitle">
              A temporary list of OPENFORM LAB products and modules to explore.
            </p>
          </div>
          <button className="cart-close" onClick={handleClose} aria-label="Close">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M3 3l10 10M13 3L3 13" />
            </svg>
          </button>
        </div>

        <div className="cart-items">
          {items.length === 0 ? (
            <p className="cart-empty">No modules selected yet.</p>
          ) : (
            items.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-info">
                  <span className="cart-item-name">{item.name}</span>
                  <span className="cart-item-category">{item.category}</span>
                </div>
                <button
                  className="cart-item-remove"
                  onClick={() => onRemoveItem(item.id)}
                  aria-label={`Remove ${item.name}`}
                >
                  Remove
                </button>
              </div>
            ))
          )}
        </div>

        <div className="cart-footer">
          <button
            className="cart-action-btn"
            onClick={() => { onGoToLibrary(); handleClose(); }}
          >
            Explore Library
          </button>
          {items.length > 0 && (
            <button
              className="cart-action-btn cart-action-btn--ghost"
              onClick={onClearAll}
            >
              Clear list
            </button>
          )}
          <button
            className="cart-action-btn cart-action-btn--inquiry"
            onClick={() => setInquiryMsg(true)}
          >
            Prepare inquiry
          </button>
          {inquiryMsg && (
            <p className="cart-inquiry-msg">Inquiry feature coming soon.</p>
          )}
        </div>
      </aside>
    </div>
  );
}

// ─── Root component ───────────────────────────────────────────────────────────

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedModuleId, setSelectedModuleId] = useState(modules[0].id);
  const [showDropdown, setShowDropdown] = useState(false);
  const [panelLeft, setPanelLeft] = useState(0);
  const dropdownTimer = useRef(null);
  const productLinkRef = useRef(null);

  // Search state
  const [searchOpen, setSearchOpen] = useState(false);

  // Home floating elements scroll visibility (title, copy, explore button)
  const [showHomeFloating, setShowHomeFloating] = useState(true);

  useEffect(() => {
    if (currentPage !== "home") {
      setShowHomeFloating(true);
      return;
    }
    function handleScroll() {
      setShowHomeFloating(window.scrollY <= 260);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [currentPage]);

  // Cart state
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  // Plus-icon feedback state
  const [clickedPlusId, setClickedPlusId] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);
  const toastTimer = useRef(null);

  function addToCart(item) {
    setCartItems((prev) =>
      prev.some((i) => i.id === item.id) ? prev : [...prev, item]
    );
  }

  function handlePlusClick(module) {
    const isAlready = cartItems.some((i) => i.id === module.id);
    if (!isAlready) {
      addToCart({
        id: module.id,
        name: module.title,
        category: "Expansion Module",
        shortDescription: module.introDescription,
      });
    }
    clearTimeout(toastTimer.current);
    setClickedPlusId(module.id);
    setToastMessage(isAlready ? "Already in list" : "Added to list");
    toastTimer.current = setTimeout(() => {
      setClickedPlusId(null);
      setToastMessage(null);
    }, 900);
  }

  function removeFromCart(id) {
    setCartItems((prev) => prev.filter((i) => i.id !== id));
  }

  function clearCart() {
    setCartItems([]);
  }

  function navigateTo(page) {
    setCurrentPage(page);
    setShowDropdown(false);
  }

  function navigateFromSearch(item) {
    setCurrentPage(item.page);
    if (item.moduleId) setSelectedModuleId(item.moduleId);
    setShowDropdown(false);
  }

  const selected = modules.find((m) => m.id === selectedModuleId);

  function openDropdown() {
    clearTimeout(dropdownTimer.current);
    if (productLinkRef.current) {
      const rect = productLinkRef.current.getBoundingClientRect();
      setPanelLeft(rect.left);
    }
    setShowDropdown(true);
  }

  function scheduleClose() {
    dropdownTimer.current = setTimeout(() => setShowDropdown(false), 180);
  }

  function goToProduct() {
    setCurrentPage("product-ad1");
    setShowDropdown(false);
  }

  function goToExpansion() {
    setCurrentPage("expansion-modules");
    setShowDropdown(false);
  }

  function goToLibrary() {
    setCurrentPage("library");
    setShowDropdown(false);
  }

  function goToStory() {
    setCurrentPage("story");
    setShowDropdown(false);
  }

  return (
    <div className="page-shell">

      {/* ── Fixed navbar ── */}
      <header className="top-nav">
        <a
          className="brand"
          href="#"
          aria-label="OPENFORM LAB home"
          onClick={(e) => {
            e.preventDefault();
            if (currentPage === "home") {
              goToProduct();
            } else {
              setCurrentPage("home");
              setShowDropdown(false);
            }
          }}
        >
          <img src="/images/01-logo/openform-lab-logo.svg" alt="OPENFORM LAB" />
        </a>
        <nav className="nav-links" aria-label="Primary navigation">
          <a
            ref={productLinkRef}
            className={`nav-link${currentPage === "product-ad1" ? " active" : ""}`}
            href="#"
            onClick={(e) => { e.preventDefault(); goToProduct(); }}
            onMouseEnter={openDropdown}
            onMouseLeave={scheduleClose}
          >
            Product
          </a>
          <a
            className={`nav-link${currentPage === "expansion-modules" ? " active" : ""}`}
            href="#"
            onClick={(e) => { e.preventDefault(); goToExpansion(); }}
          >
            Expansion Module
          </a>
          <a
            className={`nav-link${currentPage === "library" ? " active" : ""}`}
            href="#"
            onClick={(e) => { e.preventDefault(); goToLibrary(); }}
          >
            Library
          </a>
          <a
            className={`nav-link${currentPage === "story" ? " active" : ""}`}
            href="#"
            onClick={(e) => { e.preventDefault(); goToStory(); }}
          >
            Story
          </a>
        </nav>
        <div className="nav-actions" aria-label="Utility navigation">
          <button
            aria-label="Search"
            onClick={() => setSearchOpen(true)}
          >
            <SearchIcon />
          </button>
          <button
            aria-label={`Cart${cartItems.length > 0 ? `, ${cartItems.length} item${cartItems.length > 1 ? "s" : ""}` : ""}`}
            className={cartItems.length > 0 ? "nav-cart-btn--has-items" : ""}
            onClick={() => setCartOpen(true)}
          >
            <CartIcon />
            {cartItems.length > 0 && (
              <span className="cart-badge">{cartItems.length}</span>
            )}
          </button>
        </div>
      </header>

      {/* ── Product dropdown ── */}
      {showDropdown && (
        <div
          className="product-dropdown-zone"
          onMouseEnter={openDropdown}
          onMouseLeave={scheduleClose}
          aria-hidden="true"
        >
          <div
            className="product-dropdown-panel"
            style={{ left: panelLeft }}
            role="menu"
            aria-label="Product menu"
          >
            {products.map((p) => (
              <button
                key={p.id}
                className={`product-dropdown-item${currentPage === "product-ad1" ? " active" : ""}`}
                role="menuitem"
                onClick={goToProduct}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── Add-to-list toast ── */}
      {toastMessage && (
        <div className="add-toast" aria-live="polite" role="status">
          {toastMessage}
        </div>
      )}

      {/* ── Search overlay ── */}
      {searchOpen && (
        <SearchOverlay
          onClose={() => setSearchOpen(false)}
          onNavigateTo={navigateFromSearch}
        />
      )}

      {/* ── Cart drawer ── */}
      {cartOpen && (
        <CartDrawer
          items={cartItems}
          onClose={() => setCartOpen(false)}
          onRemoveItem={removeFromCart}
          onClearAll={clearCart}
          onGoToLibrary={goToLibrary}
        />
      )}

      {/* ── Home page fixed overlays (outside HomePage to avoid transform containment) ── */}
      {currentPage === "home" && (
        <>
          {/* Fixed title — animation on inner element, not the fixed wrapper */}
          <div className={`home-title-block${showHomeFloating ? "" : " is-hidden"}`}>
            <div className="home-wordmark home-enter">ad-1</div>
          </div>

          {/* Fixed copy block — animation on inner element, not the fixed wrapper */}
          <div className={`home-copy-block${showHomeFloating ? "" : " is-hidden"}`}>
            <div className="home-enter-delay-1">
              <span className="home-intro-label">Next Gen Hairdryer</span>
              <h2 className="home-intro-heading">
                Built to be opened. Designed to be understood.
              </h2>
              <p className="home-intro-body">
                AD-1 is the first airflow product in the OPENFORM LAB system.
                It begins as a modular hair dryer, but its structure can be opened,
                read, and reconfigured. With magnetic snap-fit modules and
                colour-coded connectors, AD-1 turns assembly into a way of
                understanding how a product works.
              </p>
            </div>
          </div>

          {/* Fixed Explore button */}
          <div className={`home-explore-button-wrapper${showHomeFloating ? "" : " is-hidden"}`}>
            <button
              className="home-cta home-enter-delay-3"
              onClick={goToProduct}
            >
              Explore ad-1
            </button>
          </div>
        </>
      )}

      {/* ── Page content ── */}
      {currentPage === "home" ? (
        <HomePage onExplore={goToProduct} onGoToLibrary={goToLibrary} />
      ) : currentPage === "product-ad1" ? (
        <ProductAD1Page
          onGoToExpansion={goToExpansion}
          onAddToCart={addToCart}
          cartItems={cartItems}
          onNavigate={navigateTo}
        />
      ) : currentPage === "library" ? (
        <LibraryPage onAddToCart={addToCart} cartItems={cartItems} onNavigate={navigateTo} />
      ) : currentPage === "story" ? (
        <StoryPage onNavigate={navigateTo} />
      ) : (
        <section className="module-layout" aria-label="Expansion modules">
          <aside className="module-sidebar">
            {modules.map((module) => (
              <article
                className={`module-card${module.id === selectedModuleId ? " selected" : ""}`}
                key={module.id}
                onClick={() => setSelectedModuleId(module.id)}
                role="button"
                tabIndex={0}
                aria-pressed={module.id === selectedModuleId}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedModuleId(module.id);
                  }
                }}
              >
                <div className="card-image-wrap">
                  <img src={module.cardImage} alt="" />
                </div>
                <div className="tag-row">
                  {module.tags.map((tag) => (
                    <span className="module-tag" key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="card-footer">
                  <h2 className="module-card-title">{module.title}</h2>
                  <button
                    className={`module-plus-btn${clickedPlusId === module.id ? " module-plus-btn--checked" : ""}`}
                    aria-label={`Add ${module.title} to list`}
                    onClick={(e) => { e.stopPropagation(); handlePlusClick(module); }}
                  >
                    {clickedPlusId === module.id ? <CheckIcon /> : <PlusIcon />}
                  </button>
                </div>
              </article>
            ))}
          </aside>

          <div className="main-scroll" key={selectedModuleId}>
            <section className="intro-block">
              <p className="intro-label">Introduction</p>
              <h1 className="intro-title">{selected.title}</h1>
              <MetadataChips items={selected.metadata} />
              <p className="intro-description">{selected.introDescription}</p>
              <AddToListButton
                item={{
                  id: selected.id,
                  name: selected.title,
                  category: "Expansion Module",
                  shortDescription: selected.introDescription,
                }}
                onAdd={addToCart}
                isAdded={cartItems.some((i) => i.id === selected.id)}
              />
            </section>
            <section className="drawing-stage">
              <img
                className="technical-drawing"
                src={selected.mainImage}
                alt={`Exploded technical line drawing of ${selected.title}`}
              />
            </section>
            <section className="info-section" aria-label="Expansion module details">
              {infoKeys.map(({ key, label }, index) => (
                <article className="info-item" key={key}>
                  <p className="info-index">{String(index + 1).padStart(2, "0")}</p>
                  <h2 className="info-title">{label}</h2>
                  <span className="info-text">{selected[key]}</span>
                </article>
              ))}
            </section>
            <SiteFooter onNavigate={navigateTo} />
          </div>
        </section>
      )}

    </div>
  );
}
