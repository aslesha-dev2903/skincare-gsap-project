const tl = gsap.timeline({ defaults: { duration: 1.5, opacity: 0 } });

tl.from("#navbar", { y: -450 })
  .from("#card1", { x: -500 }, "-=1") // start 1s before previous ends
  .from("#card2", { x: 500 }, "-=1.2")
  .from("#pickline", { y: 30 }, "-=1.3")
  .from("#heroname", { y: 30 }, "-=1.2")
  .from("#serumbottle", { y: 350 }, "-=1.0");


gsap.registerPlugin(ScrollTrigger);

var tl2 = gsap.timeline({
  scrollTrigger: {
    trigger: "#productpage",
    start: "0% 95%",
    end: "10% 50%",
    scrub: 1,        // 👈 smooth scroll up & down
    // markers: true
  }
});

tl2.to("#serumbottle", {
  top: "200%",
  rotate: -2,   
  scale:0.4,     // ✅ correct
  ease: "none"
});

gsap.registerPlugin(ScrollTrigger);

gsap.to("#bottle5", {
  x: 500,    // moves right
  y: 400,    // moves down
  ease: "none",
  scrollTrigger: {
    trigger: "#bottle5",
    start: "top 80%",
    end: "bottom 20%",
    scrub: 1.5,     // smooth scroll up & down
    // markers: true
  }
});
