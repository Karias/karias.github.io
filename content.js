/**
 * ============================================================================
 * PORTFOLIO CONTENT DATA (./content.js)
 * ============================================================================
 * Edit any text, timeline stages, project highlights, tags, or ArtStation URLs
 * in this file. Save and refresh the browser—index.html and script.js read
 * directly from window.PORTFOLIO_CONTENT with no build step required.
 *
 * Valid filter category keys:
 *   - "digital-twins-xr"   -> Digital Twins & XR
 *   - "shaders-pipelines"  -> Shaders & Pipelines
 *   - "3d-environments"    -> 3D Environments
 * ============================================================================
 */

window.PORTFOLIO_CONTENT = {
  /* --------------------------------------------------------------------------
     HERO / PROFILE INTRO
     -------------------------------------------------------------------------- */
  hero: {
    name: 'Karias Koh Jing Wei',
    role: '3D Generalist | Technical Artist',
    bio: 'Technical Artist specialised in Game Engine asset creation, integration, and shader workflows—bridging real-world environments, Digital Twins, XR applications, and robotics systems across Unity, Unreal Engine 5, and custom engines.',
  },

  /* --------------------------------------------------------------------------
     WORK SECTION HEADINGS & SHARED NDA NOTICE
     -------------------------------------------------------------------------- */
  workSection: {
    heading: 'Selected Work',
    subtitle:
      'Technical pipeline breakdowns across NDA-protected Digital Twin and XR projects alongside public 3D environments.',
    ndaGroupTitle: 'Technical Case Studies (Professional / NDA)',
    ndaNotice:
      'Proprietary client and institutional assets are restricted under NDA; technical architecture and non-confidential breakdowns are available for discussion during interviews.',
    publicGroupTitle: 'Public 3D Projects',
    publicGroupSubtitle:
      'Real-time interactive environments built across Unity and Unreal Engine 4.',
  },

  /* --------------------------------------------------------------------------
     TECHNICAL CASE STUDIES (PROFESSIONAL / NDA)
     Each item renders a left-to-right horizontal timeline on both the page
     and inside its case study modal. Edit any stage's step, title, or detail.
     -------------------------------------------------------------------------- */
  caseStudies: [
    {
      id: 'sit-digital-twin-robotics',
      title: 'Digital Twin Campus & BIM-to-Robotics Pipeline',
      organization: 'Singapore Institute of Technology — Research Engineer',
      date: 'Sep 2024 – Nov 2026',
      badge: 'NDA-Restricted Visuals',
      categories: ['digital-twins-xr', 'shaders-pipelines'],
      summary:
        '3D asset pipeline architecture, Matterport scanning, SYV21 coordinate extraction, and WebXR performance optimization linking campus Digital Twins to robotics systems.',
      timeline: [
        {
          step: '01',
          title: 'BIM / CAD & Matterport Scans',
          detail: 'Architectural BIM/CAD models and photogrammetry interior captures.',
        },
        {
          step: '02',
          title: '3D Asset Optimization & Custom HLSL Shaders',
          detail: 'Mesh cleanup, LOD authoring, and real-time shader workflows.',
        },
        {
          step: '03',
          title: 'SYV21 Coordinate Extraction',
          detail: 'Mapping BIM/CAD and real-world survey coordinates to a shared datum.',
        },
        {
          step: '04',
          title: 'Unity / WebXR & Robotics Systems',
          detail: 'Live Digital Twin deployment with robotics linkage and WebXR optimization.',
        },
      ],
      highlights: [
        'Architected the 3D asset pipeline, optimized models for real-time engine rendering, and managed asset integration workflows to ensure performance, scalability, and visual fidelity for the Digital Twin Campus Project.',
        'Scanned and processed real-world interiors into 3D assets using photogrammetry cameras such as Matterport.',
        'Setup linkage to Robotics Systems, including extracting SYV21 coordinates from BIM/CAD models and real-world data, mapping Digital Twins to Robotics.',
        'Supervised interns and assisted developers in testing and optimizing performance for 3D scenes built for WebXR.',
      ],
      tags: ['Unity', 'WebXR', 'BIM/CAD', 'Matterport', 'SYV21', 'HLSL', 'Blender'],
    },

    {
      id: 'sit-ai-3d-shaders',
      title: 'AI-Assisted 3D Production & Shader Workflows',
      organization: 'Singapore Institute of Technology — Research Engineer',
      date: 'Sep 2024 – Nov 2026',
      badge: 'NDA-Restricted Visuals',
      categories: ['shaders-pipelines', 'digital-twins-xr'],
      summary:
        'Standardised 3D and AI-assisted production workflows alongside custom shaders and optimized assets for virtual learning applications across Unity and custom engines.',
      timeline: [
        {
          step: '01',
          title: 'Real-World Reference',
          detail: 'Source reference gathering, visual targets, and technical specs.',
        },
        {
          step: '02',
          title: 'Standardized 3D & AI Pipelines',
          detail: 'Repeatable artist workflows combining Blender, Substance, and AI tools.',
        },
        {
          step: '03',
          title: 'Custom Shaders & LOD Optimization',
          detail: 'HLSL material authoring and asset budgets tuned for target hardware.',
        },
        {
          step: '04',
          title: 'Unity & Custom Engines (Virtual Learning)',
          detail: 'Engine integration for interactive virtual learning applications.',
        },
      ],
      highlights: [
        'Standardized and optimized 3D asset creation workflows and AI pipelines for artists crafting assets for Unity and custom engines.',
        'Optimized and crafted 3D assets and shaders for virtual learning applications built in Unity and custom engines.',
      ],
      tags: ['Unity', 'Custom Engines', 'HLSL', 'AI Pipelines', 'Blender', 'Substance Painter'],
    },

    {
      id: 'enterprise-digital-twins-ue5',
      title: 'Enterprise Digital Twins & Real-Time Sensor UI',
      organization:
        'Blue Silo Pte Ltd (Technical Art Consultant, Nov 2023 – May 2024) & Virspatial Technologies Pte Ltd (Technical Artist / Intern, Jan 2022 – May 2023)',
      date: 'Jan 2022 – May 2024',
      badge: 'NDA-Restricted Visuals',
      categories: ['digital-twins-xr', 'shaders-pipelines'],
      summary:
        'Unreal Engine 4 & 5 technical blueprints, custom shaders, and sensor-driven UMG UI built for enterprise and public-sector Digital Twin deployments.',
      timeline: [
        {
          step: '01',
          title: 'Real-World IoT Sensors',
          detail: 'Live telemetry and facility operational data feeds.',
        },
        {
          step: '02',
          title: 'UE4/UE5 Blueprints & UMG UI',
          detail: 'Sensor-driven UMG interface blueprints and interactive logic.',
        },
        {
          step: '03',
          title: 'Custom Shaders & 3D Twin Assets',
          detail: 'Real-time materials, scene assembly, and Jira/GitHub build integration.',
        },
        {
          step: '04',
          title: 'Enterprise Client Deployments',
          detail: 'Production rollouts across public-sector and commercial partners.',
        },
      ],
      highlights: [
        'Specialised in technical blueprints and shaders in Unreal Engine 5, including setting up Unreal Engine UMG UI Blueprints driven by real-world sensor data.',
        'Provided Unreal Engine 5 consultation, coaching, and technical assistance to developers and artists.',
        'Contributed directly to client projects for public-sector and enterprise partners including CAG, PUB, DSTA, NCS, NHG, NUS, SingTel, JLL, and Valspar.',
        'Managed project integration, code compilation, and builds via Jira and GitHub.',
      ],
      partners: ['CAG', 'PUB', 'DSTA', 'NCS', 'NHG', 'NUS', 'SingTel', 'JLL', 'Valspar'],
      tags: ['Unreal Engine 4 & 5', 'Blueprints', 'UMG UI', 'Shaders', 'Jira', 'GitHub'],
    },
  ],

  /* --------------------------------------------------------------------------
     PUBLIC 3D PROJECTS
     Update text, thumbnail/gallery paths, or paste any YouTube or Vimeo link
     into videoUrl (automatically converted to an embedded video player).
     -------------------------------------------------------------------------- */
  publicProjects: [
    {
      id: 'cafe-de-springfield',
      title: 'Cafe De Springfield — Interactive VR Environment',
      organization: 'Solo Project, 3D Artist',
      date: 'Jan 2022 – Apr 2022',
      badge: 'Public Project',
      categories: ['3d-environments', 'digital-twins-xr'],
      image: './assets/cafe-springfield.webp',
      imageAlt: 'Cafe De Springfield interactive 3D VR environment interior rendered in Unity',
      gallery: [
        {
          src: './assets/cafe-springfield.webp',
          alt: 'Cafe De Springfield — main interior bar and lounge view in Unity',
        },
        {
          src: './assets/cafe-springfield-2.webp',
          alt: 'Cafe De Springfield — interior render view 2',
        },
        {
          src: './assets/cafe-springfield-3.webp',
          alt: 'Cafe De Springfield — interior render view 3',
        },
        {
          src: './assets/cafe-springfield-4.webp',
          alt: 'Cafe De Springfield — interior render view 4',
        },
        {
          src: './assets/cafe-springfield-5.webp',
          alt: 'Cafe De Springfield — interior render view 5',
        },
      ],
      fallbackTitle: 'Cafe De Springfield',
      fallbackSubtitle: 'Unity · VRChat SDK · 3D Environment',
      artstationUrl: 'https://www.artstation.com/artwork/qQAdNL',
      videoUrl: 'https://www.youtube.com/watch?v=VD5XTJXsNhE',
      summary:
        'Full 3D spatial reconstruction of the cafe from "Girls\' Frontline" built from 2D sprites, packaged into a playable Unity & VRChat SDK VR scene.',
      highlights: [
        'Designed spatial layout from 2D in-game sprites of the cafe from "Girls\' Frontline".',
        'Crafted all 3D assets, textures, and lighting solo.',
        'Integrated into a Unity Package executable and VRChat SDK for public players to join and interact with the scene in VR.',
      ],
      tags: ['Unity', 'VRChat SDK', '3D Environment', 'Blender', 'Substance Painter'],
    },

    {
      id: 'sol-station',
      title: 'Sol Station — Unreal Engine 4 Environment',
      organization: 'Producer & Unreal Technical Artist — DigiPen Student Project',
      date: 'Jan 2021 – Aug 2021',
      badge: 'Public Project',
      categories: ['3d-environments', 'shaders-pipelines'],
      image: './assets/sol-station.webp',
      imageAlt: 'Sol Station stylized sci-fi transit concourse environment rendered in Unreal Engine 4',
      gallery: [
        {
          src: './assets/sol-station.webp',
          alt: 'Sol Station — main concourse view in Unreal Engine 4',
        },
        {
          src: './assets/sol-station-2.webp',
          alt: 'Sol Station — environment render view 2',
        },
        {
          src: './assets/sol-station-3.webp',
          alt: 'Sol Station — environment render view 3',
        },
        {
          src: './assets/sol-station-4.webp',
          alt: 'Sol Station — environment render view 4',
        },
      ],
      fallbackTitle: 'Sol Station',
      fallbackSubtitle: 'Unreal Engine 4 · Blueprints · Lighting',
      artstationUrl: 'https://www.artstation.com/artwork/kQl2Y6',
      videoUrl: 'https://vimeo.com/807535358',
      summary:
        'Real-time Unreal Engine 4 environment featuring modular 3D assets, technical blueprints, lighting, and team production management.',
      highlights: [
        'Planned and scheduled the project team for the creation of a real-time Unreal Engine 4 environment.',
        'Created 3D assets, technical blueprints, and lighting, and organised and implemented all project assets in-engine.',
      ],
      tags: ['Unreal Engine 4', 'Blueprints', 'Lighting', 'Production', '3ds Max'],
    },

    /* ------------------------------------------------------------------------
       FUTURE R&D / SHADER DEMO TEMPLATE
       Uncomment this object, drop a 16:9 image in ./assets/, and refresh.
       ------------------------------------------------------------------------
    {
      id: 'rd-shader-demo-01',
      title: 'Custom HLSL / Omniverse Shader Prototype',
      organization: 'Personal R&D — Technical Art',
      date: '2026',
      badge: 'R&D Demo',
      categories: ['shaders-pipelines'],
      image: './assets/rd-shader-demo.webp',
      imageAlt: 'Real-time custom HLSL shader demo',
      gallery: [
        { src: './assets/rd-shader-demo.webp', alt: 'Shader prototype view 1' },
      ],
      fallbackTitle: 'R&D Shader Demo',
      fallbackSubtitle: 'HLSL · Unity · Omniverse',
      artstationUrl: 'https://www.artstation.com/karias-k',
      videoUrl: '',
      summary:
        'Brief summary of the shader technique, performance target, or real-time pipeline experiment.',
      highlights: [
        'Describe shader math, profiling metrics, or pipeline automation here.',
        'Document target frame budget and real-time integration details.',
      ],
      tags: ['HLSL', 'Unity', 'NVIDIA Omniverse'],
    },
    */
  ],
};
