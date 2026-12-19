// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-media",
          title: "Media",
          description: "Click on an item to see its details and play videos.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/media/";
          },
        },{id: "nav-research",
          title: "Research",
          description: "My intended focus is in the fields related to sustainability with a big focus on electrochemistry and transport phenomena.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/research/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "There&#39;s also a visual timeline all the way at the bottom! You can also click the download if you want the PDF version of my CV.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "dropdown-projects",
              title: "Projects",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/projects/";
              },
            },{id: "dropdown-publications",
              title: "Publications",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/publications/";
              },
            },{id: "dropdown-blog",
              title: "Blog",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/blog/";
              },
            },{id: "dropdown-notes",
              title: "Notes",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/notes/";
              },
            },{id: "dropdown-links",
              title: "Links",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/links/";
              },
            },{id: "post-my-meal-plan",
        
          title: "My Meal Plan",
        
        description: "My food plan for frugal freegan graduate students",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/meal_plan/";
          
        },
      },{id: "post-useful-linux-applications",
        
          title: "Useful Linux Applications",
        
        description: "Linux applications that I use commonly",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/useful_linux_applications/";
          
        },
      },{id: "post-nextcloud-guide",
        
          title: "Nextcloud Guide",
        
        description: "Microsoft 365 and Google Suite Replacement",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/nextcloud_guide/";
          
        },
      },{id: "post-not-crash-cam",
        
          title: "Not Crash Cam",
        
        description: "Most times, I don&#39;t crash. Here are some of my highlights.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/not_crash_cam/";
          
        },
      },{id: "post-crash-cam",
        
          title: "Crash Cam",
        
        description: "Crashes happen. Here are a few.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/crash_cam/";
          
        },
      },{id: "post-useful-desktop-applications",
        
          title: "Useful Desktop Applications",
        
        description: "Just some useful applications that I grew fond of over the years.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/useful_desktop_applications/";
          
        },
      },{id: "post-take-back-your-control-android",
        
          title: "Take Back Your Control - Android",
        
        description: "Guide to De-bloating Android",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/take_back_android/";
          
        },
      },{id: "notes-calculus-2-notes",
          title: 'Calculus 2 Notes',
          description: "",
          section: "Notes",handler: () => {
              window.location.href = "/notes/UMBC_MATH152/";
            },},{id: "notes-differential-equations-notes",
          title: 'Differential Equations Notes',
          description: "",
          section: "Notes",handler: () => {
              window.location.href = "/notes/UMBC_MATH225/";
            },},{id: "notes-dynamics-notes",
          title: 'Dynamics Notes',
          description: "",
          section: "Notes",handler: () => {
              window.location.href = "/notes/UMBC_ENME221/";
            },},{id: "notes-fluid-mechanics-notes",
          title: 'Fluid Mechanics Notes',
          description: "",
          section: "Notes",handler: () => {
              window.location.href = "/notes/UMBC_ENME320/";
            },},{id: "notes-applied-mathematics-in-mechanics-notes",
          title: 'Applied Mathematics in Mechanics Notes',
          description: "",
          section: "Notes",handler: () => {
              window.location.href = "/notes/BU_ME712/";
            },},{id: "notes-poor-economics",
          title: 'Poor Economics',
          description: "",
          section: "Notes",handler: () => {
              window.location.href = "/notes/banerjee_duflo_poor_economics/";
            },},{id: "notes-renewable-energy",
          title: 'Renewable Energy',
          description: "",
          section: "Notes",handler: () => {
              window.location.href = "/notes/sorensen_renewable_energy/";
            },},{id: "notes-electrochemistry",
          title: 'Electrochemistry',
          description: "",
          section: "Notes",handler: () => {
              window.location.href = "/notes/BU_ME545/";
            },},{id: "notes-theory-of-heat-transfer",
          title: 'Theory of Heat Transfer',
          description: "",
          section: "Notes",handler: () => {
              window.location.href = "/notes/BU_ME519/";
            },},{id: "notes-impact-networks",
          title: 'Impact Networks',
          description: "",
          section: "Notes",handler: () => {
              window.location.href = "/notes/ehrlichman_impact_networks/";
            },},{id: "notes-social-entrepreneurship",
          title: 'Social Entrepreneurship',
          description: "",
          section: "Notes",handler: () => {
              window.location.href = "/notes/praszkier_nowak_social_entrepreneurship/";
            },},{id: "projects-cube-3000",
          title: 'Cube 3000',
          description: "Oversized fidget cube that also vibrates.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/cube_3000/";
            },},{id: "projects-dbf-2024-competition",
          title: 'DBF 2024 Competition',
          description: "Recap of the 2023-2024 DBF competition",
          section: "Projects",handler: () => {
              window.location.href = "/projects/dbf_2024_competition/";
            },},{id: "projects-dbf-proposals",
          title: 'DBF Proposals',
          description: "Proposals for the AIAA DBF competition",
          section: "Projects",handler: () => {
              window.location.href = "/projects/dbf_proposals/";
            },},{id: "projects-active-and-passive-filament-dryer",
          title: 'Active and Passive Filament Dryer',
          description: "DIY dehydrator and drybox for 3D printing",
          section: "Projects",handler: () => {
              window.location.href = "/projects/dehydrator/";
            },},{id: "projects-dovetail-freebie",
          title: 'Dovetail Freebie',
          description: "A freestyle 5&quot; quadcopter.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/dt_fb/";
            },},{id: "projects-dovetail-firestyle",
          title: 'Dovetail Firestyle',
          description: "A cinematic/freestyle 6&quot; quadcopter.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/dt_fs/";
            },},{id: "projects-getting-started-beginner-rc-plane",
          title: 'Getting Started: Beginner RC Plane',
          description: "Detailed tutorial on getting started to your first RC plane",
          section: "Projects",handler: () => {
              window.location.href = "/projects/getting_started_rc/";
            },},{id: "projects-headtracker-with-fpv-camera-prototype",
          title: 'Headtracker with FPV Camera (Prototype)',
          description: "Roll and tilt gimbal with headtracking",
          section: "Projects",handler: () => {
              window.location.href = "/projects/headtracker_prototype/";
            },},{id: "projects-suas-2025-competition",
          title: 'SUAS 2025 Competition',
          description: "Recap of the 2024-2025 SUAS competition",
          section: "Projects",handler: () => {
              window.location.href = "/projects/suas_2025_competition/";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/Rozario_Turibius_Resume.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%74%75%72%69%62%69%75%73@%62%75.%65%64%75", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/turibiusrozario", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0001-8888-8873", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=tzZvB3kAAAAJ", "_blank");
        },
      },{
        id: 'social-custom_social',
        title: 'Custom_social',
        section: 'Socials',
        handler: () => {
          window.open("https://matrix.to/#/@tiberius_dreadnought:matrix.org", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
