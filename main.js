
// main.js
// This script animates a dot along specified paths in an SVG schematic
// using GSAP's MotionPathPlugin. The paths are defined in the SVG file and
// the animation is triggered by a button click.
// Ensure GSAP and MotionPathPlugin are included in your HTML file
// before this script runs.
// Example: <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.11.5/gsap.min.js"></script>
// Example: <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.11.5/MotionPathPlugin.min.js"></script>
// Ensure the SVG is embedded in your HTML with an id of "svgContainer"
// Example: <object id="svgContainer" type="image/svg+xml" data="CT5-Schematic-v1.svg"></object>
// Ensure the play button and source select elements exist in your HTML
// Example:
// <button id="playButton">Play Animation</button>
// <select id="sourceSelect">
//   <option value="source1">Source 1</option>
//   <option value="source2">Source 2</option>
// </select>

gsap.registerPlugin(MotionPathPlugin);


// Set path to be animated using 'activePath' array
// Tubing Segment IDs from schematic:
// tube_S1_TC1
// tube_S2_TC1
// tube_TC1_TC3
// tube_TC3_OC1
// tube_S3_TC2
// tube_S4_TC2
// tube_FM_S_inlet
// tube_FMinlet_S3
// tube_FMinlet_S4
// tube_FMinlet_S2
// tube_FMinlet_S1
// tube_TC2_TC4
// tube_TC3_FC1
// tube_TC4_FC1
// tube_FC1_OC5
// tube_OC1_OC2
// tube_OC2_OC3
// tube_OC3_OC4
// tube_OC4_OC5
// tube_OC5_OC6
// tube_OC1_O5
// tube_OC2_O4
// tube_OC3_O3
// tube_OC4_O2
// tube_OC5_O1
// tube_OC6_AMB_P3
// tube_OC6_AMB_Prime

// Wait until the SVG is loaded
document.addEventListener("DOMContentLoaded", () => {
  const svg = document.getElementById("svgContainer");
  const playButton = document.getElementById("playButton");
  const pauseButton = document.getElementById("pauseButton");
  const pauseTimeline = gsap.timeline({ paused: true });
  const sourceSelect = document.getElementById("sourceSelect");

  // Define the active path segments to animate
  // S1 to OC5
  // const activePath = ["#tube_S1_TC1", "#tube_TC1_TC3", "#tube_TC3_OC1",
  //  "#tube_OC1_OC2", "#tube_OC2_OC3", "#tube_OC3_OC4", "#tube_OC4_OC5",
  //  "#tube_OC5_O1"];

  // Uncomment the line below for path S2 to O1
  // const activePath = ["#tube_S2_TC1", "#tube_TC1_TC3", "#tube_TC3_OC1",
  //   "#tube_OC1_OC2", "#tube_OC2_OC3", "#tube_OC3_OC4", "#tube_OC4_OC5",
  //   "#tube_OC5_O1"];

  // Map each source to its path array
  const sourcePaths = {
    S1_fill: [
      "#tube_S1_TC1", "#tube_TC1_TC3", "#tube_TC3_OC1",
      "#tube_OC1_OC2", "#tube_OC2_OC3", "#tube_OC3_OC4",
      "#tube_OC4_OC5", "#tube_OC5_O1"
    ],
    S2_fill: [
      "#tube_S2_TC1", "#tube_TC1_TC3", "#tube_TC3_OC1",
      "#tube_OC1_OC2", "#tube_OC2_OC3", "#tube_OC3_OC4",
      "#tube_OC4_OC5", "#tube_OC5_O1"
    ],
    S3_fill: [
      "#tube_S3_TC2", "#tube_TC2_TC4", "#tube_TC4_TC3", "#tube_TC3_OC1",
      "#tube_OC1_OC2", "#tube_OC2_OC3", "#tube_OC3_OC4",
      "#tube_OC4_OC5", "#tube_OC5_O1"
    ],
    S4_fill: [
      "#tube_S4_TC2", "#tube_TC2_TC4", "#tube_TC4_TC3", "#tube_TC3_OC1",
      "#tube_OC1_OC2", "#tube_OC2_OC3", "#tube_OC3_OC4",
      "#tube_OC4_OC5", "#tube_OC5_O1"
    ],
    S1_form: [
      "#tube_S1_TC1", "#tube_TC1_TC3", "#tube_TC3_TC4",
      "#tube_TC4_FC1", "#tube_FC1_FM"
    ],
    S2_form: [
      "#tube_S2_TC1", "#tube_TC1_TC3", "#tube_TC3_TC4", 
      "#tube_TC4_FC1", "#tube_FC1_FM"
    ],
    S3_form: [
      "#tube_S3_TC2", "#tube_TC2_TC4", "#tube_TC4_FC1", "#tube_FC1_FM"   
    ],
    S4_form: [
      "#tube_S4_TC2", "#tube_TC2_TC4",  "#tube_TC4_FC1", "#tube_FC1_FM"
    ],
    FM_P1: [
      "#tube_FM_S_inlet",
       "#tube_FMinlet_S2", "#tube_TC1_TC3", "#tube_TC3_OC1",
       "#tube_OC1_OC2", "#tube_OC2_OC3", "#tube_OC3_OC4",
       "#tube_OC4_OC5", "#tube_OC5_O1"
    ],
    FM_P2: [
      "#tube_FM_S_inlet",
       "#tube_FMinlet_S3", "#tube_TC2_TC4", 
       "#tube_TC4_TC3", "#tube_TC3_OC1",
       "#tube_OC1_OC2", "#tube_OC2_OC3", "#tube_OC3_OC4",
       "#tube_OC4_OC5", "#tube_OC5_O1"
    ]
  };

  // Stopcock default orientations and center of rotations
const stopcockDefaults = {
  stopcock_TC1: { angle: 0, cx: 284, cy: 260 },
  stopcock_TC2: { angle: 0, cx: 435, cy: 220 },
  stopcock_TC3: { angle: 180, cx: 328, cy: 416 },
  stopcock_TC4: { angle: 180, cx: 427, cy: 416 },
  stopcock_FC1: { angle: 0, cx: 610, cy: 484 },
  stopcock_OC1: { angle: 180, cx: 190, cy: 560 },
  stopcock_OC2: { angle: 180, cx: 280, cy: 560 },
  stopcock_OC3: { angle: 180, cx: 370, cy: 560 }, 
  stopcock_OC4: { angle: 180, cx: 460, cy: 560 }, 
  stopcock_OC5: { angle: 180, cx: 550, cy: 560 }, 
  stopcock_OC6: { angle: 270, cx: 670, cy: 560 },
};

  // Define stopcock orientations for each source
  const stopcockOrientations = {
    S1_fill: {
      stopcock_TC1: 270, stopcock_TC2: 0, stopcock_TC3: 90, stopcock_TC4: 0,
      stopcock_FC1: 0,
      stopcock_OC1: 180, stopcock_OC2: 180, stopcock_OC3: 180, stopcock_OC4: 180,
      stopcock_OC5: 90, stopcock_OC6: 0
    },
    S2_fill: {
      stopcock_TC1: 180, stopcock_TC2: 0, stopcock_TC3: 90, stopcock_TC4: 0,
      stopcock_FC1: 0,
      stopcock_OC1: 180, stopcock_OC2: 180, stopcock_OC3: 180, stopcock_OC4: 180,
      stopcock_OC5: 90, stopcock_OC6: 0
    },
    S3_fill: {
      stopcock_TC1: 0, stopcock_TC2: 180, stopcock_TC3: 270, stopcock_TC4: 180,
      stopcock_FC1: 0,
      stopcock_OC1: 180, stopcock_OC2: 180, stopcock_OC3: 180, stopcock_OC4: 180,
      stopcock_OC5: 90, stopcock_OC6: 0
    },
    S4_fill: {
      stopcock_TC1: 0, stopcock_TC2: 90, stopcock_TC3: 270, stopcock_TC4: 180,
      stopcock_FC1: 0,
      stopcock_OC1: 180, stopcock_OC2: 180, stopcock_OC3: 180, stopcock_OC4: 180,
      stopcock_OC5: 90, stopcock_OC6: 0
    }, 
    S1_form: {
      stopcock_TC1: 270, stopcock_TC2: 0, stopcock_TC3: 180, stopcock_TC4: 90,
      stopcock_FC1: 270,
      stopcock_OC1: 0, stopcock_OC2: 0, stopcock_OC3: 0, stopcock_OC4: 0,
      stopcock_OC5: 0, stopcock_OC6: 0
    },
    S2_form: {
      stopcock_TC1: 180, stopcock_TC2: 0, stopcock_TC3: 180, stopcock_TC4: 90,
      stopcock_FC1: 270,
      stopcock_OC1: 0, stopcock_OC2: 0, stopcock_OC3: 0, stopcock_OC4: 0,
      stopcock_OC5: 0, stopcock_OC6: 0
    },
    S3_form: {
      stopcock_TC1: 0, stopcock_TC2: 180, stopcock_TC3: 0, stopcock_TC4: 270,
      stopcock_FC1: 270,
      stopcock_OC1: 0, stopcock_OC2: 0, stopcock_OC3: 0, stopcock_OC4: 0,
      stopcock_OC5: 0, stopcock_OC6: 0
    },
    S4_form: {
      stopcock_TC1: 0, stopcock_TC2: 90, stopcock_TC3: 0, stopcock_TC4: 270,
      stopcock_FC1: 270,
      stopcock_OC1: 0, stopcock_OC2: 0, stopcock_OC3: 0, stopcock_OC4: 0,
      stopcock_OC5: 0, stopcock_OC6: 0
    }, 
    FM_P1: {
      stopcock_TC1: 180, stopcock_TC2: 0, stopcock_TC3: 90, stopcock_TC4: 0,
      stopcock_FC1: 0,
      stopcock_OC1: 180, stopcock_OC2: 180, stopcock_OC3: 180, stopcock_OC4: 180,
      stopcock_OC5: 90, stopcock_OC6: 0
    },
    FM_P2: {
      stopcock_TC1: 0, stopcock_TC2: 180, stopcock_TC3: 270, stopcock_TC4: 180,
      stopcock_FC1: 0,
      stopcock_OC1: 180, stopcock_OC2: 180, stopcock_OC3: 180, stopcock_OC4: 180,
      stopcock_OC5: 90, stopcock_OC6: 0
    }
  };

  let highlightedPaths = [];

  function highlightActivePath(activePath) {
    // Fade out previous highlights and return a Promise
    return new Promise(resolve => {
      if (highlightedPaths.length === 0) {
        // No previous highlights, just resolve
        highlightedPaths = [];
        // Highlight new active path
        activePath.forEach(pathId => {
          const pathElem = document.querySelector(pathId);
          if (pathElem) {
            highlightedPaths.push({
              elem: pathElem,
              stroke: pathElem.getAttribute("stroke"),
              strokeWidth: pathElem.getAttribute("stroke-width")
            });
            pathElem.setAttribute("stroke", "#00BFFF");
            pathElem.setAttribute("stroke-width", "5");
            pathElem.setAttribute("stroke-opacity", "0");
          }
        });
        resolve();
        return;
      }
      let completed = 0;
      highlightedPaths.forEach(({elem, stroke, strokeWidth}, idx, arr) => {
        gsap.to(elem, { 
          duration: 0.4, 
          attr: { "stroke-opacity": 0 }, 
          onComplete: () => {
            elem.setAttribute("stroke", stroke);
            elem.setAttribute("stroke-width", strokeWidth);
            elem.removeAttribute("stroke-opacity");
            completed++;
            if (completed === arr.length) {
              highlightedPaths = [];
              // Highlight new active path
              activePath.forEach(pathId => {
                const pathElem = document.querySelector(pathId);
                if (pathElem) {
                  highlightedPaths.push({
                    elem: pathElem,
                    stroke: pathElem.getAttribute("stroke"),
                    strokeWidth: pathElem.getAttribute("stroke-width")
                  });
                  pathElem.setAttribute("stroke", "#00BFFF");
                  pathElem.setAttribute("stroke-width", "5");
                  pathElem.setAttribute("stroke-opacity", "0");
                }
              });
              resolve();
            }
          }
        });
      });
    });
  }

  let dotTimelines = [];

  playButton.addEventListener("click", () => {
    const selectedSource = sourceSelect.value;
    const activePath = sourcePaths[selectedSource];
    if (!activePath) {
      alert("No path defined for selected source.");
      return;
    }

    // Highlight the active path
    highlightActivePath(activePath);

    activePath.forEach(pathId => {
      const pathElem = document.querySelector(pathId);
      if (pathElem) {
        pathElem.setAttribute("stroke-opacity", "0");
        gsap.to(pathElem, { 
          duration: 0.6, 
          attr: { "stroke-opacity": 1 }, 
          ease: "power1.out" 
        });
      }
    });
    

    // Remove any existing dots and timelines
    dotTimelines.forEach(tl => tl.kill());
    dotTimelines = [];
    svg.querySelectorAll(".animDot").forEach(dot => dot.remove());

    // --- PUMP ANIMATIONS ---
    // Stop any previous pump animations
    gsap.killTweensOf("#pump1");
    gsap.killTweensOf("#pump2");

    if (selectedSource === "S1_fill" || selectedSource === "S2_fill" || 
      selectedSource === "S1_form" || selectedSource === "S2_form" ||
      selectedSource === "FM_P1") {
      // Pump 1 rotates counter-clockwise
      gsap.to("#pump1", {
        rotate: "-=360",
        transformOrigin: "50% 50%",
        repeat: -1,
        ease: "linear",
        duration: 1.2
      });
    } else if (selectedSource === "S3_fill" || selectedSource === "S4_fill" ||
      selectedSource === "S3_form" || selectedSource === "S4_form" ||
      selectedSource === "FM_P2") {
      // Pump 2 rotates clockwise
      gsap.to("#pump2", {
        rotate: "+=360",
        transformOrigin: "50% 50%",
        repeat: -1,
        ease: "linear",
        duration: 1.2
      });
    } else {
      // FM or other: stop both pumps
      gsap.set("#pump1", { rotate: 0 });
      gsap.set("#pump2", { rotate: 0 });
    }
    // ---- END PUMP ANIMATIONS ----

    // ---- STOPCOCK ANIMATIONS ----
    // Reset all stopcocks to default before applying new rotations
    Object.entries(stopcockDefaults).forEach(([scId, def]) => {
      const scElem = svg.querySelector(`#${scId}`);
      if (scElem) {
        gsap.set(scElem, {
          rotate: def.angle,
          transformOrigin: "35.55 35.55" //`${def.cx} ${def.cy}`
        });
      }
    });

    // Apply new stopcock orientations for this path, if defined
    const orientationMap = stopcockOrientations[selectedSource];
    if (orientationMap) {
      Object.entries(orientationMap).forEach(([scId, relAngle]) => {
        const def = stopcockDefaults[scId];
        const scElem = svg.querySelector(`#${scId}`);
        if (scElem && def) {
          gsap.to(scElem, {
            rotate: def.angle + relAngle,
            transformOrigin: "35.55 35.55", // Center of stopcocks with 80x80 size`,
            duration: 1.2,
            ease: "power2.inOut"
          });
        }
      });
    }
    // ---- END STOPCOCK ANIMATIONS


    const totalLength = activePath.reduce((sum, pathId) => {
      const pathElem = svg.querySelector(pathId);
      return pathElem ? sum + pathElem.getTotalLength() : sum;
    }, 0);

    
    // Set up info and function to create a dot element to animate along fluid paths
    const numDots = 10;
    const totalDuration = 3;  // seconds for one dot to go end→end
    const dots = [];

    function makeBolusDot(pathColor = "#00BFFF") {
      const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
      use.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", "#bolusDot");
      use.setAttribute("class", "animDot");
      use.setAttribute("width", "36");   // or whatever size you want for the bolus
      use.setAttribute("height", "18");
      use.setAttribute("x", "0");
      use.setAttribute("y", "0");
      use.style.color = pathColor;
      //use.style.transform = "none";
      return use;
    }

    // Example: Animate dots along a single path (replace "#fullRoute" with your path or build a combined path)
    for (let i = 0; i < numDots; i++) {
      //const dot = makeDot();
      //svg.appendChild(dot);

          // Create and append the dot

      // Example: get the color of the active path (first segment)
      const firstPathElem = svg.querySelector(activePath[0]);
      const pathColor = firstPathElem ? firstPathElem.getAttribute("stroke") : "#00BFFF";
      const dot = makeBolusDot(pathColor);

       // After inserting the dot into the SVG
      if (firstPathElem) {
        const startPoint = firstPathElem.getPointAtLength(0);

        // Compute tangent angle at the start (use a small delta)
        const delta = 0.01;
        const pt1 = firstPathElem.getPointAtLength(0);
        const pt2 = firstPathElem.getPointAtLength(delta * firstPathElem.getTotalLength());
        const angle = Math.atan2(pt2.y - pt1.y, pt2.x - pt1.x) * 180 / Math.PI;

        // Center and rotate the bolus dot
        const dotWidth = 36;
        const dotHeight = 18;
        dot.setAttribute(
          "transform",
          `translate(${startPoint.x + dotWidth / 4},
            ${startPoint.y - dotHeight * 2}) rotate(${angle})`
        );
      }

      const tubeSegments = svg.querySelector("#tubeSegments");
      tubeSegments.parentNode.insertBefore(dot, tubeSegments.nextSibling);

      dots.push(dot);

      // Compute the delay so dots are evenly spaced
      const delay = (i * totalDuration) / numDots;

      // New timeline for this dot
      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 0,
        defaults: { ease: "none" },
        delay
      });

      // Sequence each segment with proportional durations
      let prevPathEnd = 0;
      activePath.forEach(pathId => {
        const pathElem = svg.querySelector(pathId);
        if (!pathElem) return;
        const segLen = pathElem.getTotalLength();
        const segDur = (segLen / totalLength) * totalDuration;

        if (pathElem) {
          pathElem.setAttribute("stroke-opacity", "0");
          gsap.to(pathElem, { 
            duration: 0.6, 
            attr: { "stroke-opacity": 1 }, 
            ease: "power1.out" 
          });
          // Move the path to the end of its parent so it appears on top
          pathElem.parentNode.appendChild(pathElem);
        }

        tl.to(dot, {
          duration: segDur,
          motionPath: {
            path: pathElem,
            align: pathElem,
            alignOrigin: [0.5, 0.5],
            autoRotate: true,
            useSVGTransform: true
          }
        });
        prevPathEnd += segLen;
      });
      dotTimelines.push(tl); // <-- Store timeline
    }
  });
  pauseButton.addEventListener("click", () => {
    dotTimelines.forEach(tl => tl.pause());
    gsap.globalTimeline.pause(); // pauses all GSAP tweens, including pumps
  });
  resumeButton.addEventListener("click", () => {
    dotTimelines.forEach(tl => tl.play());
    gsap.globalTimeline.play(); // resumes all GSAP tweens, including pumps
  });

  // Add a stop button to kill all animations and reset the state
  const stopButton = document.getElementById("stopButton");
  stopButton.addEventListener("click", () => {
    // Kill all dot timelines
    dotTimelines.forEach(tl => tl.kill());
    dotTimelines = [];

    // Remove all animated dots
    svg.querySelectorAll(".animDot, #animDot").forEach(dot => dot.remove());

    // Restore all highlighted paths to their original style
    highlightedPaths.forEach(({elem, stroke, strokeWidth}) => {
      elem.setAttribute("stroke", stroke);
      elem.setAttribute("stroke-width", strokeWidth);
      elem.removeAttribute("stroke-opacity");
    });
    highlightedPaths = [];

    // Stop any pump animations and reset rotation
    gsap.killTweensOf("#pump1");
    gsap.killTweensOf("#pump2");
    gsap.set("#pump1", { rotate: 0 });
    gsap.set("#pump2", { rotate: 0 });

    // Reset all stopcocks to their default orientation
    Object.entries(stopcockDefaults).forEach(([scId, def]) => {
      const scElem = svg.querySelector(`#${scId}`);
      if (scElem) {
        gsap.to(scElem, {
          rotate: def.angle,
          transformOrigin: "35.55 35.55", //`${def.cx} ${def.cy}`,
          duration: 0.5,
          ease: "power2.inOut"
        });
      }
    });

  });
});
