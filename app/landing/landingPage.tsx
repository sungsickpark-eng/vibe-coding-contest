<!DOCTYPE html>

<html class="dark" lang="ko"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>천하제일바이브코딩 - The Neon Pulse</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&amp;family=Inter:wght@300;400;500;600;700&amp;family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
            display: inline-block;
            line-height: 1;
            text-transform: none;
            letter-spacing: normal;
            word-wrap: normal;
            white-space: nowrap;
            direction: ltr;
        }
        .glass-card {
            background: rgba(53, 52, 58, 0.4);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
        }
        .vibe-gradient-text {
            background: linear-gradient(135deg, #ecb2ff 0%, #8800b9 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        body {
            background-color: #131318;
            color: #e4e1e9;
            overflow-x: hidden;
        }
    </style>
<script id="tailwind-config">
        tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              "colors": {
                      "on-secondary-fixed": "#002022",
                      "on-secondary-container": "#00686f",
                      "on-tertiary": "#3a3000",
                      "on-primary-fixed-variant": "#74009f",
                      "primary-container": "#8800b9",
                      "on-surface": "#e4e1e9",
                      "error": "#ffb4ab",
                      "primary": "#ecb2ff",
                      "secondary-fixed": "#7df4ff",
                      "inverse-primary": "#9900cf",
                      "on-secondary": "#00363a",
                      "on-primary-container": "#ecb4ff",
                      "on-error": "#690005",
                      "surface-container-lowest": "#0e0e13",
                      "surface-container-high": "#2a292f",
                      "surface-dim": "#131318",
                      "secondary": "#d3fbff",
                      "surface-variant": "#35343a",
                      "on-primary": "#520071",
                      "surface-bright": "#39383e",
                      "surface-container-low": "#1b1b20",
                      "error-container": "#93000a",
                      "on-secondary-fixed-variant": "#004f54",
                      "primary-fixed-dim": "#ecb2ff",
                      "tertiary": "#e9c400",
                      "on-surface-variant": "#cbc3d9",
                      "on-primary-fixed": "#320047",
                      "tertiary-fixed": "#ffe16d",
                      "surface-container-highest": "#35343a",
                      "tertiary-fixed-dim": "#e9c400",
                      "on-tertiary-fixed-variant": "#544600",
                      "surface-tint": "#ecb2ff",
                      "surface-container": "#1f1f25",
                      "on-error-container": "#ffdad6",
                      "outline-variant": "#494456",
                      "outline": "#948da2",
                      "secondary-fixed-dim": "#00dbe9",
                      "on-tertiary-container": "#4c3e00",
                      "on-background": "#e4e1e9",
                      "inverse-on-surface": "#303036",
                      "primary-fixed": "#f8d8ff",
                      "tertiary-container": "#c9a900",
                      "surface": "#131318",
                      "secondary-container": "#00eefc",
                      "inverse-surface": "#e4e1e9",
                      "on-tertiary-fixed": "#221b00",
                      "background": "#131318"
              },
              "borderRadius": {
                      "DEFAULT": "0.125rem",
                      "lg": "0.25rem",
                      "xl": "0.5rem",
                      "full": "0.75rem"
              },
              "fontFamily": {
                      "headline": ["Space Grotesk"],
                      "body": ["Inter"],
                      "label": ["Plus Jakarta Sans"]
              }
            },
          },
        }
      </script>
</head>
<body class="font-body">
<!-- Top Navigation Bar -->
<nav class="fixed top-0 w-full z-50 bg-[#131318]/80 backdrop-blur-xl border-b border-[#494456]/15 shadow-[0_20px_40px_rgba(0,0,0,0.4)]">
<div class="flex justify-between items-center h-20 px-8 max-w-[1440px] mx-auto">
<div class="text-2xl font-black tracking-tighter text-[#ecb2ff] italic font-headline">
                천하제일바이브코딩
            </div>
<div class="hidden md:flex gap-10 items-center">
<a class="text-slate-400 hover:text-white transition-colors font-label text-xs tracking-widest uppercase" href="#">Daily Ranking</a>
<a class="text-slate-400 hover:text-white transition-colors font-label text-xs tracking-widest uppercase" href="#">Weekly</a>
<a class="text-slate-400 hover:text-white transition-colors font-label text-xs tracking-widest uppercase" href="#">Hall of Fame</a>
<a class="text-slate-400 hover:text-white transition-colors font-label text-xs tracking-widest uppercase" href="#">Submit</a>
</div>
<button class="px-6 py-2 rounded-xl bg-gradient-to-r from-primary to-primary-container text-on-primary-fixed font-label font-bold text-xs uppercase tracking-wider hover:shadow-[0_0_20px_rgba(236,178,255,0.3)] transition-all active:scale-95 duration-200">
                Login
            </button>
</div>
</nav>
<main class="pt-20">
<!-- Hero Section -->
<section class="relative min-h-[921px] flex items-center justify-center overflow-hidden px-8">
<div class="absolute inset-0 z-0">
<div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px]"></div>
<div class="absolute top-1/4 right-0 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[100px]"></div>
</div>
<div class="relative z-10 max-w-5xl text-center">
<div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 mb-8 backdrop-blur-md">
<span class="relative flex h-2 w-2">
<span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
<span class="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
</span>
<span class="font-label text-[10px] font-bold tracking-[0.1em] text-primary uppercase">🔥 2026년 4월 2회차 진행 중</span>
</div>
<h1 class="font-headline text-6xl md:text-8xl font-black tracking-tighter mb-6 leading-none italic uppercase">
                    천하제일<br/><span class="vibe-gradient-text">바이브코딩</span>대회
                </h1>
<p class="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light tracking-wide">
                    AI와 함께 감(vibe)으로 만드는 코딩 축제. 논리보다 감각, 코드보다 결과물로 증명하세요.
                </p>
<div class="flex flex-col md:flex-row items-center justify-center gap-6 mb-16">
<button class="w-full md:w-auto px-10 py-5 rounded-xl bg-gradient-to-br from-primary to-primary-container text-on-primary-fixed font-bold text-lg shadow-[0_10px_30px_rgba(136,0,185,0.4)] hover:scale-105 active:scale-95 transition-all">
                        지금 출품하기
                    </button>
<button class="w-full md:w-auto px-10 py-5 rounded-xl border border-outline-variant/30 backdrop-blur-md bg-white/5 font-bold text-lg hover:bg-white/10 transition-all">
                        랭킹 보기
                    </button>
</div>
<div class="inline-block px-8 py-4 rounded-2xl bg-surface-container-low/50 border border-outline-variant/10 backdrop-blur-xl">
<span class="font-label text-[10px] text-slate-500 tracking-[0.2em] uppercase block mb-2">Countdown to Deadline</span>
<span class="font-headline text-3xl font-bold text-secondary-fixed italic">마감까지 D-3 (2026.04.12 23:59)</span>
</div>
</div>
</section>
<!-- Daily TOP 3 Section -->
<section class="py-24 px-8 max-w-[1440px] mx-auto">
<div class="flex items-end justify-between mb-16">
<div>
<span class="font-label text-xs font-bold tracking-[0.3em] text-primary uppercase mb-2 block">The Podium</span>
<h2 class="font-headline text-5xl font-bold tracking-tighter italic">오늘의 TOP 3</h2>
</div>
<div class="hidden md:block h-[2px] flex-grow mx-12 bg-gradient-to-r from-outline-variant/20 to-transparent"></div>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-8 items-end">
<!-- 2nd Place -->
<div class="order-2 md:order-1 group">
<div class="glass-card rounded-3xl p-6 border border-outline-variant/10 hover:border-secondary/30 transition-all duration-500 relative overflow-hidden h-[480px] flex flex-col">
<div class="absolute top-4 left-4 z-20">
<div class="w-12 h-12 rounded-full bg-slate-300/20 backdrop-blur-md flex items-center justify-center border border-slate-300/30">
<span class="material-symbols-outlined text-slate-300" style="font-variation-settings: 'FILL' 1;">workspace_premium</span>
</div>
</div>
<div class="relative h-64 rounded-2xl overflow-hidden mb-6">
<img class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" data-alt="Cyberpunk high-tech interface with glowing neon lines and data visualization components" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCD_7ZKIYWw5c7-g4MhPuK8B7nml9D1eUjKx1DVT-BDc39i3fY3ZdwXIeeKmAZTeWDNktveCmkkqtqjcLHf9liBJX_nlVbroh8yrIwsmdr48wtxikplrZL1Mf936uG9PIo7ukIJ3bjvuR0saoDhunuvjSwiKy8xlkmqQ9En7qVSvsV976aHdTGYCNgCwzye4hMVVOBJKw4g-Er7xLKbbZO7GqbH41l7otNHuGFDpihWE1uo58IB0YM8r8LzrrIJR0zPvKK7hv_soA"/>
<div class="absolute inset-0 bg-gradient-to-t from-surface/80 to-transparent"></div>
</div>
<h3 class="font-headline text-2xl font-bold mb-2">Neural Synth UI</h3>
<p class="text-slate-400 font-label text-xs uppercase tracking-wider mb-auto">By CodeWhisperer</p>
<div class="flex justify-between items-center mt-6">
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-secondary-fixed text-lg" style="font-variation-settings: 'FILL' 1;">favorite</span>
<span class="font-headline font-bold">1,204</span>
</div>
<span class="text-slate-500 font-label text-[10px] font-bold border border-outline-variant/20 px-3 py-1 rounded-full">#2 SILVER</span>
</div>
</div>
</div>
<!-- 1st Place -->
<div class="order-1 md:order-2 group">
<div class="bg-surface-container-high/60 backdrop-blur-2xl rounded-3xl p-8 border border-tertiary/20 hover:border-tertiary/50 transition-all duration-500 relative overflow-hidden h-[540px] flex flex-col shadow-[0_30px_60px_rgba(0,0,0,0.6)]">
<div class="absolute top-6 left-6 z-20">
<div class="w-16 h-16 rounded-full bg-tertiary/20 backdrop-blur-md flex items-center justify-center border border-tertiary/40">
<span class="material-symbols-outlined text-tertiary text-3xl" style="font-variation-settings: 'FILL' 1;">stars</span>
</div>
</div>
<div class="relative h-72 rounded-2xl overflow-hidden mb-8">
<img class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" data-alt="Abstract 3D rendering of glowing purple and gold crystals floating in a dark digital void" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAsLOg2IhiDYDNVY4vjXScBloRucbF2D5f9KZfGk9ISb1nJOQOsmNog5BGrVnuy10KDCO_PRnyQ0-Mxfx1UlP8l72kB4P7_rRXFGJwrqgejeCSM1E8PZQAlpIqnjo7XSF40FSceCgHg9oCanKBhB5O2OlkJBHFxBHLNj-sjTiwv4_hlNeAAKvuz1SVbIlDNW3wb1FazIpN2nMCHKBeWeqANmBSjd35ieqtuWnAfOHqD6V9RhlSqYamDd6R8qn_QGhbwshSQdr94g"/>
<div class="absolute inset-0 bg-gradient-to-t from-surface/90 to-transparent"></div>
</div>
<h3 class="font-headline text-3xl font-black mb-2 italic">Aether Flow Engine</h3>
<p class="text-tertiary font-label text-sm uppercase tracking-widest font-bold mb-auto">By VibeMaster_99</p>
<div class="flex justify-between items-center mt-6">
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-tertiary text-2xl" style="font-variation-settings: 'FILL' 1;">favorite</span>
<span class="font-headline text-2xl font-black">3,892</span>
</div>
<span class="text-tertiary font-label text-xs font-black bg-tertiary/10 border border-tertiary/30 px-4 py-1.5 rounded-full tracking-widest">#1 GOLD</span>
</div>
</div>
</div>
<!-- 3rd Place -->
<div class="order-3 group">
<div class="glass-card rounded-3xl p-6 border border-outline-variant/10 hover:border-primary/30 transition-all duration-500 relative overflow-hidden h-[440px] flex flex-col">
<div class="absolute top-4 left-4 z-20">
<div class="w-12 h-12 rounded-full bg-[#885d3a]/20 backdrop-blur-md flex items-center justify-center border border-[#885d3a]/30">
<span class="material-symbols-outlined text-[#885d3a]" style="font-variation-settings: 'FILL' 1;">military_tech</span>
</div>
</div>
<div class="relative h-56 rounded-2xl overflow-hidden mb-6">
<img class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" data-alt="Detailed close-up of computer motherboard components with vibrant cyan and magenta backlighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAs1qS4JfeS1v_tqos0YbnjV6nuA5tu0UZpC30cY4CdukRI3eSUq6FKst9DnwMECfxDw444ctM0IZPvUlDTK9Ac1T_rPB52rIg8pSDRo62845QTW4qnOOnKmIJ99Esmv4NILBSHQKpOKtF8wnQy5iW2-t54kKWABw1cghfS589lIlPpoNqOWZwzZbrhL8kENWg90wTTOoHu6vym84TAcwlWqLa86PYfFMU7gD542EKR3h2JsaBZ7cLrQvC1zvf362caELX4Dp-fBA"/>
<div class="absolute inset-0 bg-gradient-to-t from-surface/80 to-transparent"></div>
</div>
<h3 class="font-headline text-2xl font-bold mb-2">Neon Debugger</h3>
<p class="text-slate-400 font-label text-xs uppercase tracking-wider mb-auto">By NeonSoul</p>
<div class="flex justify-between items-center mt-6">
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-primary text-lg" style="font-variation-settings: 'FILL' 1;">favorite</span>
<span class="font-headline font-bold">856</span>
</div>
<span class="text-slate-500 font-label text-[10px] font-bold border border-outline-variant/20 px-3 py-1 rounded-full">#3 BRONZE</span>
</div>
</div>
</div>
</div>
</section>
<!-- Latest Submissions Section -->
<section class="py-24 px-8 max-w-[1440px] mx-auto bg-surface-container-lowest/30 rounded-[3rem]">
<div class="flex items-center justify-between mb-16">
<div>
<h2 class="font-headline text-4xl font-bold tracking-tighter italic uppercase">실시간 최신 출품작</h2>
<p class="text-slate-500 font-label text-xs tracking-widest mt-2">LATEST VIBES FROM THE COMMUNITY</p>
</div>
<button class="flex items-center gap-2 text-primary font-label text-sm font-bold hover:gap-4 transition-all">
                    VIEW ALL <span class="material-symbols-outlined">arrow_forward</span>
</button>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
<!-- Submission Card 1 (Large) -->
<div class="lg:col-span-2 lg:row-span-2 group relative overflow-hidden rounded-3xl bg-surface-container-high border border-outline-variant/10">
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" data-alt="Smooth abstract digital waves flowing in a dark environment with soft purple and teal highlights" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfrBVQvIMlt27_oz5CfBWwPUlZ8g1NI2luVgiHIRYkoXTODQTYsQfqPTntQDPNKlKb1gtErtHRdccvHgebd-T3kVgBr5Ho4Q4CtfouSAKnMFtNdTBV36ttWn45nKjsT9kUrMmQAkxA9iQT_1olIZ-DoRVq7Xz6ihrMU0YOWMjD0MS0Cct5ecBGo3oEEnGRdM7r978eIjbfTdtadDbyRXeB-znw4LouzRYDAGYUIzcmSDS4v7nqTdLIqBSBBiesniMSvaZUwVAxkQ"/>
<div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
<div class="absolute bottom-0 left-0 p-8 w-full">
<div class="flex gap-2 mb-4">
<span class="px-3 py-1 rounded-full bg-secondary-fixed/10 border border-secondary-fixed/20 text-secondary-fixed font-label text-[10px] font-bold tracking-wider">CLAUDE 3.5</span>
<span class="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-label text-[10px] font-bold tracking-wider">VITE</span>
</div>
<h4 class="font-headline text-3xl font-bold mb-2">Liquid Shader Portfolio</h4>
<p class="text-slate-400 text-sm mb-6 max-w-md">By CreativeCoder — 감성적인 쉐이더 효과를 적용한 인터랙티브 포트폴리오 템플릿입니다.</p>
<div class="flex items-center justify-between">
<div class="flex items-center gap-4">
<div class="flex items-center gap-1">
<span class="material-symbols-outlined text-primary" style="font-variation-settings: 'FILL' 1;">favorite</span>
<span class="font-headline font-bold">428</span>
</div>
<div class="flex items-center gap-1 text-slate-400">
<span class="material-symbols-outlined text-sm">visibility</span>
<span class="font-headline text-sm font-bold">1.2k</span>
</div>
</div>
<button class="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md flex items-center justify-center transition-colors">
<span class="material-symbols-outlined text-white">favorite</span>
</button>
</div>
</div>
</div>
<!-- Submission Card 2 -->
<div class="group relative overflow-hidden rounded-3xl bg-surface-container-high border border-outline-variant/10 h-80">
<img class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" data-alt="Cinematic close-up of developer coding in a dark room with heavy purple ambient lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4ZuHxGnd4FchV9d-dU7M6VG1G1S3rloR_bkIR2pwikZxVlOG4CGqD6b3dn6kvlSiFcx18Znp7p--9yXAAP4Mx5J3Z0s9NLGJ8VOx8jvoIUkxgHg8kf9tRvx9tbtN9HkbZGOXBXMMdxq9AYIeFb5u2ZFc-Yj4IxhZUQqCLPO9yUB-yI5ikdvmZGKgu686WTfYb8v25CQ5cSM5_6FeQkT3cdpKauLAFfJmnUNLoU_jozlghBfbuAGZrLlHBzkJDXJ6z67ScvfL6sQ"/>
<div class="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"></div>
<div class="absolute bottom-0 left-0 p-6 w-full">
<h4 class="font-headline text-xl font-bold mb-1">Cyber-Log View</h4>
<p class="text-slate-400 text-[10px] uppercase font-label font-bold tracking-widest mb-3">GPT-4o | Tailwind</p>
<div class="flex items-center justify-between">
<span class="font-headline font-bold text-primary">156 votes</span>
<button class="text-white/40 hover:text-primary transition-colors">
<span class="material-symbols-outlined text-lg">favorite</span>
</button>
</div>
</div>
</div>
<!-- Submission Card 3 -->
<div class="group relative overflow-hidden rounded-3xl bg-surface-container-high border border-outline-variant/10 h-80">
<img class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" data-alt="Vibrant globe made of data points and connecting lines in deep blue and neon purple" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCzAQRGVMfFFWQVaVaDiyDAXFRh1LEUupp4vH8CguVUEJz6XN3Z-Be-OPUIhwkp0WLy-79DYplDvisEvlvdra6oJ6VjA4YIURoU85f4IsykmCztE4jM_C5FNknKLrv8mtcQFBH5SefgDkuczSnR7vbL4WTsUaajj1mXzlkuVoJw8dnB8T7UZRVMlccVVPvniZU2LUqTb-_nLMzOK2Gd0IZt3VjwBowcyQdXGglSkwdIVay_2H0RG1FrJKW11b7Vk1KSg84zVecadw"/>
<div class="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"></div>
<div class="absolute bottom-0 left-0 p-6 w-full">
<h4 class="font-headline text-xl font-bold mb-1">Nexus Data Viz</h4>
<p class="text-slate-400 text-[10px] uppercase font-label font-bold tracking-widest mb-3">D3.js | Claude</p>
<div class="flex items-center justify-between">
<span class="font-headline font-bold text-primary">89 votes</span>
<button class="text-white/40 hover:text-primary transition-colors">
<span class="material-symbols-outlined text-lg">favorite</span>
</button>
</div>
</div>
</div>
<!-- Submission Card 4 -->
<div class="group relative overflow-hidden rounded-3xl bg-surface-container-high border border-outline-variant/10 h-80">
<img class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" data-alt="Soft ethereal gradient of pastel purple and blue colors blending smoothly together" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB61vJOLwIMFeT3m9e1S92fPX5k1Jo8_99Sd1dQ_5jHBcx1HSynrTGvteZ5mFv7vNiXNgzhi0Iay6xZ5A7ZH3mYIKvCRevRNSLc4Kd_3_qa3au7qKbLaiIt_KptBKtXPdHFxPuyIh4oP0rY-uePX8-4UGZaExNNb0sW2cOrqQ-ezZcNrs7hfSJ6xzoDf1QT-WTHGnZ6Xij2zhYCVHcCM80iIYyGgQPgYqvlSb7dsLRjllyTVD8YZhDP-YqglkScjbDeZQlv9T_XJQ"/>
<div class="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"></div>
<div class="absolute bottom-0 left-0 p-6 w-full">
<h4 class="font-headline text-xl font-bold mb-1">Cloud Vibe App</h4>
<p class="text-slate-400 text-[10px] uppercase font-label font-bold tracking-widest mb-3">React Native | Midjourney</p>
<div class="flex items-center justify-between">
<span class="font-headline font-bold text-primary">231 votes</span>
<button class="text-white/40 hover:text-primary transition-colors">
<span class="material-symbols-outlined text-lg">favorite</span>
</button>
</div>
</div>
</div>
<!-- Submission Card 5 -->
<div class="group relative overflow-hidden rounded-3xl bg-surface-container-high border border-outline-variant/10 h-80">
<img class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" data-alt="Geometric patterns of glowing code and technical diagrams in a 3D isometric perspective" src="https://lh3.googleusercontent.com/aida-public/AB6AXuARRPpkQSxvajost-G_Qg7dqoIe9kk73l7qgO-FEDQnVy0jGVLNQUF5dD8pMVHsnuGHezwIaFfGA_Sb2RIkQLof0CzyI_dpgVaBbyVUHliR9E0kRuc-32mdrRVaq9-alGuesuXfV7gErql6pvnlQBbkpUXzvcv8HixIu7YA3cblrACxWWlSel88VwWYCUSvU7utsAEkRzKEtKIBbzA8ROnVyXUKUQtxcWN7rmTCjuwx3PWxI9xCj0vBROeGtOlXt1hS0y4b3-Okqg"/>
<div class="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"></div>
<div class="absolute bottom-0 left-0 p-6 w-full">
<h4 class="font-headline text-xl font-bold mb-1">Logic Flow Pro</h4>
<p class="text-slate-400 text-[10px] uppercase font-label font-bold tracking-widest mb-3">Python | GPT-4</p>
<div class="flex items-center justify-between">
<span class="font-headline font-bold text-primary">112 votes</span>
<button class="text-white/40 hover:text-primary transition-colors">
<span class="material-symbols-outlined text-lg">favorite</span>
</button>
</div>
</div>
</div>
</div>
</section>
<!-- Hall of Fame Preview -->
<section class="py-32 px-8 overflow-hidden">
<div class="max-w-[1440px] mx-auto relative">
<div class="absolute -top-24 -right-24 text-[20rem] font-black text-white/[0.03] italic font-headline select-none leading-none">VIBE</div>
<div class="relative z-10 flex flex-col md:flex-row items-center gap-16">
<div class="md:w-1/2">
<span class="font-label text-xs font-bold tracking-[0.5em] text-tertiary uppercase mb-4 block">Legendary Projects</span>
<h2 class="font-headline text-7xl font-black italic tracking-tighter mb-8 leading-tight">명예의<br/><span class="text-tertiary">전당</span></h2>
<p class="text-slate-400 text-lg mb-10 max-w-md">역대 우승자들의 혁신적인 작업물들을 확인하세요. 기술과 감성이 만난 최고의 순간들입니다.</p>
<button class="px-8 py-4 rounded-xl border-2 border-tertiary text-tertiary font-bold hover:bg-tertiary hover:text-on-tertiary transition-all">
                            전당 입장하기
                        </button>
</div>
<div class="md:w-1/2 grid grid-cols-2 gap-4">
<div class="space-y-4 pt-12">
<div class="aspect-square rounded-2xl overflow-hidden border border-tertiary/20">
<img class="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" data-alt="Minimalist dashboard UI with elegant typography and subtle shadows on a dark background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDf5H0AIb1druoFPGwJU3IWWE_DJmm7PkcSq6iETP5oR1cWY3-PMGB8uVKsHsYmrGAK7qsDlakzLeaq2T-y5-acQUkADhFYTndpK84C1xMBYk47Z-rxHa6fJ7UfmQC5Tvf4UBUaZ7kM1LGaeS1UrQpob0YUEx_WvJ5hNYu3W3bOQUdRyelU8ik8h-QWowp4wfxsHxVdXA7zGyqVGJeoKVkRM3bFDifzxqtj2eJhT_5S9WMMsfJvM1tsxBnMC8Sso05QpJ3rLGUleg"/>
</div>
<div class="aspect-[4/5] rounded-2xl overflow-hidden border border-tertiary/20">
<img class="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" data-alt="Complex 3D data visualization charts with vibrant neon colors on a dark screen" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBf1BWdCVUsfsWOWPudZGzcI4sAgvcpic65UJ0Hp-pdaXVh0vBYVEkVz1_JYTFHg-IBcSP-M8HOJ3r2CjDYQKz_e6acaTH1AT6ztPpY0cDOxuuODE-P2Zbbs8hIqJ-Xkbr_kz86iPBTHgjZTpHU5_b1mklWYtiCsDLHEmD3oW4KsqGHFtfKVgNehBYuKTYR9XZIXnjwBJXBhQqz3v2jHWS9Ymj2bbP5Uzkv_BtcR5FAv48avGiHyO2CdRFR_7hK5l1evSeeAlPipQ"/>
</div>
</div>
<div class="space-y-4">
<div class="aspect-[4/5] rounded-2xl overflow-hidden border border-tertiary/20">
<img class="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" data-alt="Abstract 3D architectural rendering with futuristic materials and dramatic lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdgW2zU8R8RIxMBbcDGzUsCuzW8fhz0KuAgT_OsQ6MikE1eP528TPl0kAA_wmPvjpmi9JswCT_he_skt2jOB9fuBtzHFufDetJgv9OieH7ouq1Zt_OUXMT5CFXrYCQSZ6-WWpCy2lpjJcUDsGCXWnT1ExEM31e5gdF89ezB-e0kLXcTH36xb9zuaXetO1Ra--mx97d0g3qSTyY2tMyELuDlsxi51ODx6hp-9IWN83Z5h2qaNy-VFXl5mqZ1dBtFBLghYePH15Z5A"/>
</div>
<div class="aspect-square rounded-2xl overflow-hidden border border-tertiary/20">
<img class="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" data-alt="Professional UI design with clean white space and vibrant accent colors" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYiHyzko1fcJmq1SXSS6xBzKO0gK9x6LoiWkfFq3Eigedz7xnrLQNTYpJARIdCtjhPoc0_UDRrLn3s0JCb3nQp8HAybXgPEV_9RS8eSOtMiwr8Z4fRF-SeX0dlIVY4cTrFZJGwrhrqn6BiQBkencEv2EM2kMhbjom4hHrfiPnBhZx_pVfFuafzHAhKxxyR-RBVSaeQnuhWoqRF5ZMthkLlQJMs0Mg4qV08v528D6dARpL1i_rks_Pm0JlSzSWXd9ZB7i9-tKOxPA"/>
</div>
</div>
</div>
</div>
</div>
</section>
<!-- Competition Cycle / Info Summary -->
<section class="py-24 border-t border-outline-variant/10">
<div class="max-w-6xl mx-auto px-8">
<div class="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
<div class="group">
<div class="w-20 h-20 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
<span class="material-symbols-outlined text-primary text-4xl">edit_square</span>
</div>
<h4 class="font-headline text-xl font-bold mb-3 italic">월-토 출품/투표</h4>
<p class="text-slate-500 text-sm">한 주 동안 당신의 '바이브'를 담은 코드를 마음껏 출품하고 커뮤니티의 선택을 받으세요.</p>
</div>
<div class="group">
<div class="w-20 h-20 rounded-full bg-secondary-fixed/10 border border-secondary-fixed/20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
<span class="material-symbols-outlined text-secondary-fixed text-4xl">analytics</span>
</div>
<h4 class="font-headline text-xl font-bold mb-3 italic">일요일 집계</h4>
<p class="text-slate-500 text-sm">매주 일요일, 한 주간의 모든 투표 데이터와 커뮤니티 반응을 집계하여 최고의 작업을 선별합니다.</p>
</div>
<div class="group">
<div class="w-20 h-20 rounded-full bg-tertiary/10 border border-tertiary/20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
<span class="material-symbols-outlined text-tertiary text-4xl">celebration</span>
</div>
<h4 class="font-headline text-xl font-bold mb-3 italic">일요일 밤 결과 발표</h4>
<p class="text-slate-500 text-sm">일요일 자정, 새로운 우승자와 전당 등록자가 발표되며 명예로운 트로피가 수여됩니다.</p>
</div>
</div>
</div>
</section>
</main>
<!-- Footer -->
<footer class="bg-[#131318] border-t border-[#494456]/10 w-full py-12 px-8">
<div class="flex flex-col md:flex-row justify-between items-center gap-6 max-w-7xl mx-auto">
<div class="text-lg font-bold text-[#8800b9] font-headline italic">
                천하제일바이브코딩
            </div>
<div class="flex gap-8 items-center">
<a class="font-label uppercase tracking-[0.05em] text-[10px] text-slate-500 hover:text-[#7df4ff] transition-colors opacity-80 hover:opacity-100" href="#">Terms</a>
<a class="font-label uppercase tracking-[0.05em] text-[10px] text-slate-500 hover:text-[#7df4ff] transition-colors opacity-80 hover:opacity-100" href="#">Privacy</a>
<a class="font-label uppercase tracking-[0.05em] text-[10px] text-slate-500 hover:text-[#7df4ff] transition-colors opacity-80 hover:opacity-100" href="#">Discord</a>
<a class="font-label uppercase tracking-[0.05em] text-[10px] text-slate-500 hover:text-[#7df4ff] transition-colors opacity-80 hover:opacity-100" href="#">Github</a>
</div>
<div class="font-label uppercase tracking-[0.05em] text-[10px] text-slate-500">
                © 2026 THE NEON PULSE. ALL RIGHTS RESERVED.
            </div>
</div>
</footer>
</body></html>