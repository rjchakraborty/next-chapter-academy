(function () {
  window.NCA_ROBOTICS_SCHEMATICS = window.NCA_ROBOTICS_SCHEMATICS || {};
  Object.assign(window.NCA_ROBOTICS_SCHEMATICS, {
    rob_ch05_l01: {
      title: "Free-Body Ramp Forces & 30:1 Gearbox",
      kind: "Mechanical Diagram",
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 300">' +
        '<defs>' +
        '<pattern id="bpgrid" width="30" height="30" patternUnits="userSpaceOnUse">' +
        '<path d="M 30 0 L 0 0 0 30" fill="none" stroke="#15151c" stroke-width="1"/>' +
        '</pattern>' +
        '<marker id="arrB" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#60a5fa"/>' +
        '</marker>' +
        '<marker id="arrG" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#4ade80"/>' +
        '</marker>' +
        '<marker id="arrA" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#fbbf24"/>' +
        '</marker>' +
        '<marker id="arrR" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#f87171"/>' +
        '</marker>' +
        '<marker id="arrP" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a78bfa"/>' +
        '</marker>' +
        '<marker id="arrM" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a1a1aa"/>' +
        '</marker>' +
        '</defs>' +
        '<rect width="720" height="300" fill="#09090d"/>' +
        '<rect width="720" height="300" fill="url(#bpgrid)"/>' +
        '<line x1="20" y1="30" x2="700" y2="30" stroke="#242430" stroke-width="1"/>' +
        '<text x="24" y="22" font-size="11.5" font-weight="600" fill="#f4f4f6" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">FREE-BODY 10 DEG RAMP &amp; 30:1 MESHING GEARBOX</text>' +
        '<text x="696" y="22" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">CH 5.1</text>' +
        '<polygon points="42,232 350,232 350.0,143.7" fill="#14141d" stroke="#a1a1aa" stroke-width="1.5"/>' +
        '<line x1="26" y1="232" x2="364" y2="232" stroke="#64748b" stroke-width="1.2"/>' +
        '<path d="M 102,232 A 60,60 0 0 0 99.7,215.5" fill="none" stroke="#fbbf24" stroke-width="1.5"/>' +
        '<text x="110" y="223" font-size="10.5" font-weight="400" fill="#fbbf24" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">10 deg</text>' +
        '<polygon points="155.3,180.8 236.0,157.6 226.6,125.0 145.9,148.1" fill="#162133" stroke="#60a5fa" stroke-width="1.6"/>' +
        '<circle cx="213.2" cy="165.2" r="17" fill="#0d1522" stroke="#4ade80" stroke-width="2.2"/>' +
        '<circle cx="213.2" cy="165.2" r="5" fill="#4ade80"/>' +
        '<circle cx="167.4" cy="186.7" r="9" fill="#181822" stroke="#a1a1aa" stroke-width="1.6"/>' +
        '<circle cx="198.9" cy="151.6" r="5" fill="#fbbf24"/>' +
        '<text x="162.9266032995512" y="155.6318397817563" font-size="10.5" font-weight="400" fill="#fbbf24" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">2.0 kg</text>' +
        '<line x1="198.9" y1="151.6" x2="198.9" y2="221.6" stroke="#f87171" stroke-width="2" marker-end="url(#arrR)"/>' +
        '<text x="206.9266032995512" y="219.6318397817563" font-size="10.5" font-weight="400" fill="#f87171" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">mg = 19.62 N</text>' +
        '<line x1="198.9" y1="151.6" x2="184.6" y2="101.6" stroke="#60a5fa" stroke-width="1.8" marker-end="url(#arrB)"/>' +
        '<text x="180.59346079706725" y="93.64623159296372" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">N (75% drive)</text>' +
        '<line x1="213.2" y1="169.2" x2="286.3" y2="148.3" stroke="#4ade80" stroke-width="2.2" marker-end="url(#arrG)"/>' +
        '<text x="278.28094419913566" y="134.26847601244583" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">F_req = 4.37 N</text>' +
        '<line x1="152.0" y1="169.3" x2="102.0" y2="183.6" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#arrA)"/>' +
        '<text x="109.40185404764259" y="173.5918968588435" font-size="10.5" font-weight="400" fill="#fbbf24" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">mg sin10+rr</text>' +
        '<text x="196" y="262" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">r=32.5 mm | T=0.071 N-m/wheel (0.142 @ 2x)</text>' +
        '<line x1="382" y1="42" x2="382" y2="275" stroke="#242430" stroke-width="1" stroke-dasharray="4 4"/>' +
        '<path d="M 463.9,140.2 L 463.4,143.2 L 470.8,146.5 L 469.0,151.1 L 461.3,148.6 L 458.4,152.6 L 456.2,154.8 L 460.3,161.8 L 456.1,164.5 L 451.4,157.9 L 446.7,159.5 L 443.7,159.9 L 442.8,168.0 L 437.9,167.7 L 437.9,159.6 L 433.1,158.1 L 430.5,156.7 L 425.0,162.7 L 421.2,159.6 L 426.0,153.1 L 423.0,149.1 L 421.7,146.4 L 413.7,148.0 L 412.5,143.3 L 420.2,140.8 L 420.1,135.8 L 420.6,132.8 L 413.2,129.5 L 415.0,124.9 L 422.7,127.4 L 425.6,123.4 L 427.8,121.2 L 423.7,114.2 L 427.9,111.5 L 432.6,118.1 L 437.3,116.5 L 440.3,116.1 L 441.2,108.0 L 446.1,108.3 L 446.1,116.4 L 450.9,117.9 L 453.5,119.3 L 459.0,113.3 L 462.8,116.4 L 458.0,122.9 L 461.0,126.9 L 462.3,129.6 L 470.3,128.0 L 471.5,132.7 L 463.8,135.2 Z" fill="#1a1829" stroke="#a78bfa" stroke-width="1.6"/>' +
        '<circle cx="442" cy="138" r="11" fill="#09090d" stroke="#a78bfa" stroke-width="1.5"/>' +
        '<path d="M 621.8,151.1 L 621.0,154.9 L 629.4,158.5 L 628.0,163.4 L 619.0,162.0 L 616.6,167.9 L 614.9,171.4 L 622.2,176.9 L 619.6,181.3 L 611.2,177.8 L 607.5,182.9 L 605.1,185.9 L 610.8,193.0 L 607.2,196.7 L 599.9,191.3 L 595.1,195.4 L 592.0,197.7 L 595.8,206.0 L 591.5,208.7 L 585.7,201.7 L 580.0,204.5 L 576.5,206.0 L 578.2,215.0 L 573.4,216.6 L 569.4,208.4 L 563.2,209.8 L 559.4,210.4 L 559.0,219.5 L 553.9,219.9 L 552.0,211.0 L 545.7,210.9 L 541.8,210.5 L 539.2,219.3 L 534.2,218.5 L 534.5,209.3 L 528.4,207.7 L 524.7,206.5 L 520.1,214.4 L 515.4,212.3 L 517.9,203.6 L 512.3,200.5 L 509.0,198.4 L 502.7,205.0 L 498.6,201.9 L 503.1,194.0 L 498.4,189.7 L 495.8,186.9 L 488.0,191.7 L 484.8,187.7 L 491.1,181.1 L 487.6,175.8 L 485.7,172.5 L 477.0,175.3 L 474.8,170.7 L 482.5,165.8 L 480.3,159.8 L 479.3,156.1 L 470.2,156.8 L 469.2,151.7 L 477.8,148.8 L 477.1,142.5 L 477.0,138.6 L 468.0,137.1 L 468.2,132.0 L 477.3,131.2 L 478.2,124.9 L 479.0,121.1 L 470.6,117.5 L 472.0,112.6 L 481.0,114.0 L 483.4,108.1 L 485.1,104.6 L 477.8,99.1 L 480.4,94.7 L 488.8,98.2 L 492.5,93.1 L 494.9,90.1 L 489.2,83.0 L 492.8,79.3 L 500.1,84.7 L 504.9,80.6 L 508.0,78.3 L 504.2,70.0 L 508.5,67.3 L 514.3,74.3 L 520.0,71.5 L 523.5,70.0 L 521.8,61.0 L 526.6,59.4 L 530.6,67.6 L 536.8,66.2 L 540.6,65.6 L 541.0,56.5 L 546.1,56.1 L 548.0,65.0 L 554.3,65.1 L 558.2,65.5 L 560.8,56.7 L 565.8,57.5 L 565.5,66.7 L 571.6,68.3 L 575.3,69.5 L 579.9,61.6 L 584.6,63.7 L 582.1,72.4 L 587.7,75.5 L 591.0,77.6 L 597.3,71.0 L 601.4,74.1 L 596.9,82.0 L 601.6,86.3 L 604.2,89.1 L 612.0,84.3 L 615.2,88.3 L 608.9,94.9 L 612.4,100.2 L 614.3,103.5 L 623.0,100.7 L 625.2,105.3 L 617.5,110.2 L 619.7,116.2 L 620.7,119.9 L 629.8,119.2 L 630.8,124.3 L 622.2,127.2 L 622.9,133.5 L 623.0,137.4 L 632.0,138.9 L 631.8,144.0 L 622.7,144.8 Z" fill="#111d20" stroke="#4ade80" stroke-width="1.6"/>' +
        '<circle cx="550" cy="138" r="48" fill="none" stroke="#242430" stroke-width="1" stroke-dasharray="3 3"/>' +
        '<circle cx="550" cy="138" r="18" fill="#09090d" stroke="#4ade80" stroke-width="1.6"/>' +
        '<line x1="538" y1="138" x2="562" y2="138" stroke="#4ade80" stroke-width="1"/>' +
        '<line x1="550" y1="126" x2="550" y2="150" stroke="#4ade80" stroke-width="1"/>' +
        '<path d="M 420,102 A 40,40 0 0 1 464,102" fill="none" stroke="#a78bfa" stroke-width="1.6" marker-end="url(#arrP)"/>' +
        '<path d="M 606,66 A 92,92 0 0 0 532,50" fill="none" stroke="#4ade80" stroke-width="1.6" marker-end="url(#arrG)"/>' +
        '<text x="442" y="78" font-size="10.5" font-weight="600" fill="#a78bfa" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif">Pinion</text>' +
        '<text x="442" y="190" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">6.3 mN-m</text>' +
        '<text x="442" y="206" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">4500 RPM</text>' +
        '<text x="546" y="244" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">30:1 (eta=0.75) -&gt; 150 RPM = 0.51 m/s</text>' +
        '<text x="546" y="262" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">v = 2 pi r (RPM/60) | F = T/r</text>' +
        '<text x="550" y="134" font-size="10.5" font-weight="600" fill="#f4f4f6" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif">WHEEL</text>' +
        '<text x="550" y="148" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">65 mm</text>' +
        '</svg>',
      legend: [{ label: "Rover / Ramp", value: "2.0 kg, 10 deg, rr=0.05" }, { label: "Linear Force", value: "4.37 N (0.071 N-m/wheel)" }, { label: "2x Target", value: "0.142 N-m (6.3 mN-m motor)" }, { label: "Output Speed", value: "150 RPM = 0.51 m/s (65 mm)" }],
      caption: "Climbing a 10 degree ramp requires 4.37 N total push; a 30:1 gearbox at 75% efficiency trades motor speed for wheel torque while 65 mm tyres maximize linear force."
    },
    rob_ch05_l02: {
      title: "4-Switch H-Bridge MOSFET Driver Schematic",
      kind: "Circuit Schematic",
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 300">' +
        '<defs>' +
        '<pattern id="bpgrid" width="30" height="30" patternUnits="userSpaceOnUse">' +
        '<path d="M 30 0 L 0 0 0 30" fill="none" stroke="#15151c" stroke-width="1"/>' +
        '</pattern>' +
        '<marker id="arrB" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#60a5fa"/>' +
        '</marker>' +
        '<marker id="arrG" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#4ade80"/>' +
        '</marker>' +
        '<marker id="arrA" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#fbbf24"/>' +
        '</marker>' +
        '<marker id="arrR" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#f87171"/>' +
        '</marker>' +
        '<marker id="arrP" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a78bfa"/>' +
        '</marker>' +
        '<marker id="arrM" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a1a1aa"/>' +
        '</marker>' +
        '</defs>' +
        '<rect width="720" height="300" fill="#09090d"/>' +
        '<rect width="720" height="300" fill="url(#bpgrid)"/>' +
        '<line x1="20" y1="30" x2="700" y2="30" stroke="#242430" stroke-width="1"/>' +
        '<text x="24" y="22" font-size="11.5" font-weight="600" fill="#f4f4f6" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">FULL 4-SWITCH H-BRIDGE SCHEMATIC &amp; CURRENT RATINGS</text>' +
        '<text x="696" y="22" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">CH 5.2</text>' +
        '<line x1="78" y1="62" x2="392" y2="62" stroke="#f87171" stroke-width="2"/>' +
        '<line x1="78" y1="242" x2="392" y2="242" stroke="#a1a1aa" stroke-width="2"/>' +
        '<text x="48" y="66" font-size="10.5" font-weight="600" fill="#f87171" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">+12V VM</text>' +
        '<text x="48" y="246" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">GND</text>' +
        '<rect x="92" y="54" width="32" height="16" rx="3" fill="#101016" stroke="#fbbf24" stroke-width="1.4"/>' +
        '<path d="M 96,62 C 103,56 113,68 120,62" fill="none" stroke="#fbbf24" stroke-width="1.4"/>' +
        '<text x="108" y="48" font-size="10.5" font-weight="400" fill="#fbbf24" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Fuse</text>' +
        '<line x1="145" y1="62" x2="145" y2="144" stroke="#60a5fa" stroke-width="1.6"/>' +
        '<line x1="134" y1="144" x2="156" y2="144" stroke="#60a5fa" stroke-width="2.2"/>' +
        '<line x1="134" y1="154" x2="156" y2="154" stroke="#60a5fa" stroke-width="2.2"/>' +
        '<line x1="145" y1="154" x2="145" y2="242" stroke="#a1a1aa" stroke-width="1.6"/>' +
        '<text x="126" y="152" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">C1</text>' +
        '<line x1="215" y1="76" x2="215" y2="88" stroke="#4ade80" stroke-width="2"/>' +
        '<line x1="215" y1="116" x2="215" y2="128" stroke="#4ade80" stroke-width="2"/>' +
        '<line x1="209" y1="88" x2="209" y2="116" stroke="#4ade80" stroke-width="2.2"/>' +
        '<line x1="201" y1="90" x2="201" y2="114" stroke="#4ade80" stroke-width="2"/>' +
        '<line x1="187" y1="102" x2="201" y2="102" stroke="#4ade80" stroke-width="1.6"/>' +
        '<line x1="209" y1="88" x2="215" y2="88" stroke="#4ade80" stroke-width="1.6"/>' +
        '<line x1="209" y1="116" x2="215" y2="116" stroke="#4ade80" stroke-width="1.6"/>' +
        '<line x1="215" y1="84" x2="231" y2="84" stroke="#a1a1aa" stroke-width="1"/>' +
        '<line x1="215" y1="120" x2="231" y2="120" stroke="#a1a1aa" stroke-width="1"/>' +
        '<line x1="231" y1="84" x2="231" y2="120" stroke="#a1a1aa" stroke-width="1"/>' +
        '<polygon points="226,107 236,107 231,97" fill="#101016" stroke="#fbbf24" stroke-width="1.1"/>' +
        '<line x1="226" y1="96" x2="236" y2="96" stroke="#fbbf24" stroke-width="1.2"/>' +
        '<text x="183" y="100" font-size="10.5" font-weight="600" fill="#4ade80" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Q1</text>' +
        '<text x="183" y="113" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">ON</text>' +
        '<line x1="345" y1="76" x2="345" y2="88" stroke="#64748b" stroke-width="2"/>' +
        '<line x1="345" y1="116" x2="345" y2="128" stroke="#64748b" stroke-width="2"/>' +
        '<line x1="351" y1="88" x2="351" y2="116" stroke="#64748b" stroke-width="2.2"/>' +
        '<line x1="359" y1="90" x2="359" y2="114" stroke="#64748b" stroke-width="2"/>' +
        '<line x1="373" y1="102" x2="359" y2="102" stroke="#64748b" stroke-width="1.6"/>' +
        '<line x1="351" y1="88" x2="345" y2="88" stroke="#64748b" stroke-width="1.6"/>' +
        '<line x1="351" y1="116" x2="345" y2="116" stroke="#64748b" stroke-width="1.6"/>' +
        '<line x1="345" y1="84" x2="329" y2="84" stroke="#a1a1aa" stroke-width="1"/>' +
        '<line x1="345" y1="120" x2="329" y2="120" stroke="#a1a1aa" stroke-width="1"/>' +
        '<line x1="329" y1="84" x2="329" y2="120" stroke="#a1a1aa" stroke-width="1"/>' +
        '<polygon points="324,107 334,107 329,97" fill="#101016" stroke="#fbbf24" stroke-width="1.1"/>' +
        '<line x1="324" y1="96" x2="334" y2="96" stroke="#fbbf24" stroke-width="1.2"/>' +
        '<text x="377" y="100" font-size="10.5" font-weight="600" fill="#a1a1aa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Q2</text>' +
        '<text x="377" y="113" font-size="10.5" font-weight="400" fill="#64748b" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">OFF</text>' +
        '<line x1="215" y1="176" x2="215" y2="188" stroke="#64748b" stroke-width="2"/>' +
        '<line x1="215" y1="216" x2="215" y2="228" stroke="#64748b" stroke-width="2"/>' +
        '<line x1="209" y1="188" x2="209" y2="216" stroke="#64748b" stroke-width="2.2"/>' +
        '<line x1="201" y1="190" x2="201" y2="214" stroke="#64748b" stroke-width="2"/>' +
        '<line x1="187" y1="202" x2="201" y2="202" stroke="#64748b" stroke-width="1.6"/>' +
        '<line x1="209" y1="188" x2="215" y2="188" stroke="#64748b" stroke-width="1.6"/>' +
        '<line x1="209" y1="216" x2="215" y2="216" stroke="#64748b" stroke-width="1.6"/>' +
        '<line x1="215" y1="184" x2="231" y2="184" stroke="#a1a1aa" stroke-width="1"/>' +
        '<line x1="215" y1="220" x2="231" y2="220" stroke="#a1a1aa" stroke-width="1"/>' +
        '<line x1="231" y1="184" x2="231" y2="220" stroke="#a1a1aa" stroke-width="1"/>' +
        '<polygon points="226,207 236,207 231,197" fill="#101016" stroke="#fbbf24" stroke-width="1.1"/>' +
        '<line x1="226" y1="196" x2="236" y2="196" stroke="#fbbf24" stroke-width="1.2"/>' +
        '<text x="183" y="200" font-size="10.5" font-weight="600" fill="#a1a1aa" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Q3</text>' +
        '<text x="183" y="213" font-size="10.5" font-weight="400" fill="#64748b" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">OFF</text>' +
        '<line x1="345" y1="176" x2="345" y2="188" stroke="#4ade80" stroke-width="2"/>' +
        '<line x1="345" y1="216" x2="345" y2="228" stroke="#4ade80" stroke-width="2"/>' +
        '<line x1="351" y1="188" x2="351" y2="216" stroke="#4ade80" stroke-width="2.2"/>' +
        '<line x1="359" y1="190" x2="359" y2="214" stroke="#4ade80" stroke-width="2"/>' +
        '<line x1="373" y1="202" x2="359" y2="202" stroke="#4ade80" stroke-width="1.6"/>' +
        '<line x1="351" y1="188" x2="345" y2="188" stroke="#4ade80" stroke-width="1.6"/>' +
        '<line x1="351" y1="216" x2="345" y2="216" stroke="#4ade80" stroke-width="1.6"/>' +
        '<line x1="345" y1="184" x2="329" y2="184" stroke="#a1a1aa" stroke-width="1"/>' +
        '<line x1="345" y1="220" x2="329" y2="220" stroke="#a1a1aa" stroke-width="1"/>' +
        '<line x1="329" y1="184" x2="329" y2="220" stroke="#a1a1aa" stroke-width="1"/>' +
        '<polygon points="324,207 334,207 329,197" fill="#101016" stroke="#fbbf24" stroke-width="1.1"/>' +
        '<line x1="324" y1="196" x2="334" y2="196" stroke="#fbbf24" stroke-width="1.2"/>' +
        '<text x="377" y="200" font-size="10.5" font-weight="600" fill="#4ade80" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Q4</text>' +
        '<text x="377" y="213" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">ON</text>' +
        '<line x1="215" y1="62" x2="215" y2="76" stroke="#4ade80" stroke-width="2"/>' +
        '<line x1="345" y1="62" x2="345" y2="76" stroke="#64748b" stroke-width="1.6"/>' +
        '<line x1="215" y1="128" x2="215" y2="176" stroke="#4ade80" stroke-width="2"/>' +
        '<line x1="345" y1="128" x2="345" y2="176" stroke="#4ade80" stroke-width="2"/>' +
        '<line x1="215" y1="228" x2="215" y2="242" stroke="#64748b" stroke-width="1.6"/>' +
        '<line x1="345" y1="228" x2="345" y2="242" stroke="#4ade80" stroke-width="2"/>' +
        '<line x1="215" y1="152" x2="256" y2="152" stroke="#4ade80" stroke-width="2.2" marker-end="url(#arrG)"/>' +
        '<line x1="304" y1="152" x2="345" y2="152" stroke="#4ade80" stroke-width="2.2"/>' +
        '<circle cx="280" cy="152" r="24" fill="#111d20" stroke="#60a5fa" stroke-width="2"/>' +
        '<text x="280" y="157" font-size="13" font-weight="700" fill="#f4f4f6" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">M</text>' +
        '<path d="M 188,62 L 215,62 L 215,75" fill="none" stroke="#4ade80" stroke-width="2.2" marker-end="url(#arrG)"/>' +
        '<path d="M 345,228 L 345,242 L 376,242" fill="none" stroke="#4ade80" stroke-width="2.2" marker-end="url(#arrG)"/>' +
        '<circle cx="215" cy="152" r="3.5" fill="#4ade80"/>' +
        '<circle cx="345" cy="152" r="3.5" fill="#4ade80"/>' +
        '<circle cx="145" cy="62" r="3" fill="#f87171"/>' +
        '<circle cx="145" cy="242" r="3" fill="#a1a1aa"/>' +
        '<text x="248" y="265" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">FWD: Q1+Q4 | Brake: Q3+Q4 | Coast: All OFF</text>' +
        '<text x="248" y="281" font-size="10.5" font-weight="400" fill="#fbbf24" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">10 kohm gate pull-downs prevent boot lunge</text>' +
        '<rect x="440" y="48" width="258" height="222" rx="8" fill="#101016" stroke="#242430" stroke-width="1"/>' +
        '<text x="456" y="70" font-size="10.5" font-weight="600" fill="#60a5fa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">MOTOR CURRENT ENVELOPE (12 V)</text>' +
        '<text x="456" y="100" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">No-load</text>' +
        '<line x1="514" y1="96" x2="638" y2="96" stroke="#1c1c28" stroke-width="10"/>' +
        '<line x1="514" y1="96" x2="526.1" y2="96" stroke="#60a5fa" stroke-width="10"/>' +
        '<text x="644" y="100" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">0.35 A</text>' +
        '<text x="456" y="128" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">Rated</text>' +
        '<line x1="514" y1="124" x2="638" y2="124" stroke="#1c1c28" stroke-width="10"/>' +
        '<line x1="514" y1="124" x2="545.0" y2="124" stroke="#4ade80" stroke-width="10"/>' +
        '<text x="644" y="128" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">0.90 A</text>' +
        '<text x="456" y="156" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">Stall</text>' +
        '<line x1="514" y1="152" x2="638" y2="152" stroke="#1c1c28" stroke-width="10"/>' +
        '<line x1="514" y1="152" x2="638.0" y2="152" stroke="#f87171" stroke-width="10"/>' +
        '<text x="644" y="156" font-size="10.5" font-weight="400" fill="#f87171" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">3.60 A</text>' +
        '<line x1="456" y1="176" x2="682" y2="176" stroke="#242430" stroke-width="1"/>' +
        '<text x="456" y="196" font-size="10.5" font-weight="600" fill="#fbbf24" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">DRIVER HEAT LOSS AT 1.0 A</text>' +
        '<text x="456" y="219" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">L298N (2.6 V)</text>' +
        '<line x1="556" y1="215" x2="646" y2="215" stroke="#f87171" stroke-width="10"/>' +
        '<text x="652" y="219" font-size="10.5" font-weight="400" fill="#f87171" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">2.6 W</text>' +
        '<text x="456" y="243" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">DRV8871</text>' +
        '<line x1="556" y1="239" x2="576" y2="239" stroke="#4ade80" stroke-width="10"/>' +
        '<text x="582" y="243" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">0.56 W (20 kHz)</text>' +
        '<text x="456" y="261" font-size="10.5" font-weight="400" fill="#64748b" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Dead-time stops shoot-through</text>' +
        '</svg>',
      legend: [{ label: "Forward Path", value: "Q1 + Q4 ON (+12 V -> M -> GND)" }, { label: "Motor Current", value: "0.35 A idle / 0.9 A rated / 3.6 A stall" }, { label: "Loss @ 1.0 A", value: "DRV8871 0.56 W vs L298N 2.6 W" }, { label: "Safe Boot", value: "10 kohm pull-downs + 20 kHz PWM" }],
      caption: "Diagonal MOSFET pairs reverse motor polarity with flyback diodes clamping inductive spikes, while dead-time prevents vertical shoot-through shorts."
    },
    rob_ch05_l03: {
      title: "Quadrature Encoder Disk & x4 Edge Decoding",
      kind: "Waveform Diagram",
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 300">' +
        '<defs>' +
        '<pattern id="bpgrid" width="30" height="30" patternUnits="userSpaceOnUse">' +
        '<path d="M 30 0 L 0 0 0 30" fill="none" stroke="#15151c" stroke-width="1"/>' +
        '</pattern>' +
        '<marker id="arrB" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#60a5fa"/>' +
        '</marker>' +
        '<marker id="arrG" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#4ade80"/>' +
        '</marker>' +
        '<marker id="arrA" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#fbbf24"/>' +
        '</marker>' +
        '<marker id="arrR" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#f87171"/>' +
        '</marker>' +
        '<marker id="arrP" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a78bfa"/>' +
        '</marker>' +
        '<marker id="arrM" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a1a1aa"/>' +
        '</marker>' +
        '</defs>' +
        '<rect width="720" height="300" fill="#09090d"/>' +
        '<rect width="720" height="300" fill="url(#bpgrid)"/>' +
        '<line x1="20" y1="30" x2="700" y2="30" stroke="#242430" stroke-width="1"/>' +
        '<text x="24" y="22" font-size="11.5" font-weight="600" fill="#f4f4f6" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">QUADRATURE ENCODER DISK &amp; 90 DEG PHASE-SHIFTED WAVEFORMS</text>' +
        '<text x="696" y="22" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">CH 5.3</text>' +
        '<circle cx="126" cy="148" r="76" fill="#13131d" stroke="#a1a1aa" stroke-width="1.5"/>' +
        '<path d="M 171.0,148.0 L 194.0,148.0 A 68,68 0 0 1 191.5,166.2 L 169.4,160.1 A 45,45 0 0 0 171.0,148.0 Z" fill="#09090d" stroke="#60a5fa" stroke-width="0.9"/>' +
        '<path d="M 163.9,172.3 L 183.2,184.8 A 68,68 0 0 1 171.3,198.7 L 156.0,181.6 A 45,45 0 0 0 163.9,172.3 Z" fill="#09090d" stroke="#60a5fa" stroke-width="0.9"/>' +
        '<path d="M 144.7,188.9 L 154.2,209.9 A 68,68 0 0 1 136.6,215.2 L 133.0,192.4 A 45,45 0 0 0 144.7,188.9 Z" fill="#09090d" stroke="#60a5fa" stroke-width="0.9"/>' +
        '<path d="M 119.6,192.5 L 116.3,215.3 A 68,68 0 0 1 98.6,210.3 L 107.9,189.2 A 45,45 0 0 0 119.6,192.5 Z" fill="#09090d" stroke="#60a5fa" stroke-width="0.9"/>' +
        '<path d="M 96.5,182.0 L 81.5,199.4 A 68,68 0 0 1 69.3,185.6 L 88.5,172.9 A 45,45 0 0 0 96.5,182.0 Z" fill="#09090d" stroke="#60a5fa" stroke-width="0.9"/>' +
        '<path d="M 82.8,160.7 L 60.8,167.2 A 68,68 0 0 1 58.0,149.0 L 81.0,148.6 A 45,45 0 0 0 82.8,160.7 Z" fill="#09090d" stroke="#60a5fa" stroke-width="0.9"/>' +
        '<path d="M 82.8,135.3 L 60.8,128.8 A 68,68 0 0 1 68.3,112.1 L 87.8,124.2 A 45,45 0 0 0 82.8,135.3 Z" fill="#09090d" stroke="#60a5fa" stroke-width="0.9"/>' +
        '<path d="M 96.5,114.0 L 81.5,96.6 A 68,68 0 0 1 96.9,86.6 L 106.7,107.3 A 45,45 0 0 0 96.5,114.0 Z" fill="#09090d" stroke="#60a5fa" stroke-width="0.9"/>' +
        '<path d="M 119.6,103.5 L 116.3,80.7 A 68,68 0 0 1 134.7,80.6 L 131.8,103.4 A 45,45 0 0 0 119.6,103.5 Z" fill="#09090d" stroke="#60a5fa" stroke-width="0.9"/>' +
        '<path d="M 144.7,107.1 L 154.2,86.1 A 68,68 0 0 1 169.8,96.0 L 155.0,113.6 A 45,45 0 0 0 144.7,107.1 Z" fill="#09090d" stroke="#60a5fa" stroke-width="0.9"/>' +
        '<path d="M 163.9,123.7 L 183.2,111.2 A 68,68 0 0 1 191.0,127.9 L 169.0,134.7 A 45,45 0 0 0 163.9,123.7 Z" fill="#09090d" stroke="#60a5fa" stroke-width="0.9"/>' +
        '<circle cx="126" cy="148" r="18" fill="#1b1b29" stroke="#a1a1aa" stroke-width="1.5"/>' +
        '<circle cx="179.3" cy="130.7" r="6" fill="#60a5fa" stroke="#f4f4f6" stroke-width="1"/>' +
        '<circle cx="181.2" cy="138.5" r="6" fill="#fbbf24" stroke="#f4f4f6" stroke-width="1"/>' +
        '<text x="206" y="126" font-size="10.5" font-weight="600" fill="#60a5fa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Ch A</text>' +
        '<text x="208" y="152" font-size="10.5" font-weight="600" fill="#fbbf24" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Ch B</text>' +
        '<path d="M 72,84 A 84,84 0 0 1 142,66" fill="none" stroke="#4ade80" stroke-width="1.6" marker-end="url(#arrG)"/>' +
        '<text x="104" y="54" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">FWD (CW)</text>' +
        '<text x="126" y="248" font-size="10.5" font-weight="600" fill="#f4f4f6" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">11 PPR x 30:1 x 4</text>' +
        '<text x="126" y="265" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">= 1,320 ticks / rev</text>' +
        '<line x1="288" y1="68" x2="288" y2="206" stroke="#1e1e2a" stroke-width="1" stroke-dasharray="3 3"/>' +
        '<line x1="326" y1="68" x2="326" y2="206" stroke="#1e1e2a" stroke-width="1" stroke-dasharray="3 3"/>' +
        '<line x1="364" y1="68" x2="364" y2="206" stroke="#1e1e2a" stroke-width="1" stroke-dasharray="3 3"/>' +
        '<line x1="402" y1="68" x2="402" y2="206" stroke="#1e1e2a" stroke-width="1" stroke-dasharray="3 3"/>' +
        '<line x1="440" y1="68" x2="440" y2="206" stroke="#1e1e2a" stroke-width="1" stroke-dasharray="3 3"/>' +
        '<line x1="478" y1="68" x2="478" y2="206" stroke="#1e1e2a" stroke-width="1" stroke-dasharray="3 3"/>' +
        '<line x1="516" y1="68" x2="516" y2="206" stroke="#1e1e2a" stroke-width="1" stroke-dasharray="3 3"/>' +
        '<line x1="554" y1="68" x2="554" y2="206" stroke="#1e1e2a" stroke-width="1" stroke-dasharray="3 3"/>' +
        '<line x1="592" y1="68" x2="592" y2="206" stroke="#1e1e2a" stroke-width="1" stroke-dasharray="3 3"/>' +
        '<line x1="630" y1="68" x2="630" y2="206" stroke="#1e1e2a" stroke-width="1" stroke-dasharray="3 3"/>' +
        '<line x1="668" y1="68" x2="668" y2="206" stroke="#1e1e2a" stroke-width="1" stroke-dasharray="3 3"/>' +
        '<polyline points="288,122 326,122 326,78 364,78 402,78 402,122 440,122 478,122 478,78 516,78 554,78 554,122 592,122 630,122 630,78 668,78" fill="none" stroke="#60a5fa" stroke-width="2.4"/>' +
        '<polyline points="288,190 326,190 364,190 364,146 402,146 440,146 440,190 478,190 516,190 516,146 554,146 592,146 592,190 630,190 668,190" fill="none" stroke="#fbbf24" stroke-width="2.4"/>' +
        '<text x="276" y="104" font-size="12" font-weight="700" fill="#60a5fa" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">A</text>' +
        '<text x="276" y="172" font-size="12" font-weight="700" fill="#fbbf24" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">B</text>' +
        '<line x1="326" y1="62" x2="364" y2="62" stroke="#4ade80" stroke-width="1.6" marker-start="url(#arrG)" marker-end="url(#arrG)"/>' +
        '<text x="345.0" y="55" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">90 deg</text>' +
        '<circle cx="326" cy="100" r="3.5" fill="#60a5fa" stroke="#09090d" stroke-width="1"/>' +
        '<circle cx="364" cy="168" r="3.5" fill="#fbbf24" stroke="#09090d" stroke-width="1"/>' +
        '<circle cx="402" cy="100" r="3.5" fill="#60a5fa" stroke="#09090d" stroke-width="1"/>' +
        '<circle cx="440" cy="168" r="3.5" fill="#fbbf24" stroke="#09090d" stroke-width="1"/>' +
        '<text x="307.0" y="212" font-size="10.5" font-weight="400" fill="#f4f4f6" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">00</text>' +
        '<text x="345.0" y="212" font-size="10.5" font-weight="400" fill="#f4f4f6" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">10</text>' +
        '<text x="383.0" y="212" font-size="10.5" font-weight="400" fill="#f4f4f6" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">11</text>' +
        '<text x="421.0" y="212" font-size="10.5" font-weight="400" fill="#f4f4f6" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">01</text>' +
        '<text x="459.0" y="212" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">00</text>' +
        '<text x="497.0" y="212" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">10</text>' +
        '<text x="535.0" y="212" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">11</text>' +
        '<text x="573.0" y="212" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">01</text>' +
        '<text x="611.0" y="212" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">00</text>' +
        '<text x="649.0" y="212" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">10</text>' +
        '<line x1="290" y1="226" x2="438" y2="226" stroke="#a78bfa" stroke-width="1.6"/>' +
        '<text x="364" y="242" font-size="10.5" font-weight="400" fill="#a78bfa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">x4 decode = 4 edges/cycle</text>' +
        '<text x="486" y="265" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">65 mm wheel: 0.155 mm/tick | dt=20 ms (50 Hz)</text>' +
        '<text x="486" y="281" font-size="10.5" font-weight="400" fill="#64748b" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">FWD: 00-&gt;10-&gt;11-&gt;01  |  REV: 00-&gt;01-&gt;11-&gt;10</text>' +
        '</svg>',
      legend: [{ label: "Resolution", value: "11 PPR x 30:1 x 4 = 1,320 ticks/rev" }, { label: "Distance / Tick", value: "0.155 mm (65 mm diameter wheel)" }, { label: "Phase Shift", value: "Ch A leads Ch B by 90 deg (FWD)" }, { label: "Sample Rate", value: "dt = 20 ms (50 Hz, PCNT/atomic)" }],
      caption: "Staggering Channels A and B by 90 electrical degrees reveals both spin direction and four unique edge transitions per slot cycle."
    },
    rob_ch05_l04: {
      title: "Closed-Loop PID Block Diagram & Step Response",
      kind: "Control Loop",
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 300">' +
        '<defs>' +
        '<pattern id="bpgrid" width="30" height="30" patternUnits="userSpaceOnUse">' +
        '<path d="M 30 0 L 0 0 0 30" fill="none" stroke="#15151c" stroke-width="1"/>' +
        '</pattern>' +
        '<marker id="arrB" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#60a5fa"/>' +
        '</marker>' +
        '<marker id="arrG" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#4ade80"/>' +
        '</marker>' +
        '<marker id="arrA" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#fbbf24"/>' +
        '</marker>' +
        '<marker id="arrR" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#f87171"/>' +
        '</marker>' +
        '<marker id="arrP" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a78bfa"/>' +
        '</marker>' +
        '<marker id="arrM" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a1a1aa"/>' +
        '</marker>' +
        '</defs>' +
        '<rect width="720" height="300" fill="#09090d"/>' +
        '<rect width="720" height="300" fill="url(#bpgrid)"/>' +
        '<line x1="20" y1="30" x2="700" y2="30" stroke="#242430" stroke-width="1"/>' +
        '<text x="24" y="22" font-size="11.5" font-weight="600" fill="#f4f4f6" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">CLOSED-LOOP PID WITH ANTI-WINDUP &amp; STEP RESPONSE</text>' +
        '<text x="696" y="22" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">CH 5.4</text>' +
        '<text x="24" y="93" font-size="10.5" font-weight="600" fill="#f4f4f6" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">r(t)</text>' +
        '<line x1="54" y1="89" x2="80" y2="89" stroke="#60a5fa" stroke-width="1.8" marker-end="url(#arrB)"/>' +
        '<circle cx="96" cy="89" r="14" fill="#101016" stroke="#60a5fa" stroke-width="1.8"/>' +
        '<text x="96" y="93" font-size="11" font-weight="700" fill="#f4f4f6" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">S</text>' +
        '<text x="79" y="81" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">+</text>' +
        '<text x="107" y="113" font-size="10.5" font-weight="400" fill="#f87171" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">-</text>' +
        '<line x1="110" y1="89" x2="146" y2="89" stroke="#a1a1aa" stroke-width="1.6"/>' +
        '<line x1="146" y1="54" x2="146" y2="124" stroke="#a1a1aa" stroke-width="1.6"/>' +
        '<line x1="146" y1="54" x2="174" y2="54" stroke="#60a5fa" stroke-width="1.6" marker-end="url(#arrB)"/>' +
        '<line x1="146" y1="89" x2="174" y2="89" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#arrA)"/>' +
        '<rect x="176" y="42" width="112" height="24" rx="4" fill="#131c2e" stroke="#60a5fa" stroke-width="1.4"/>' +
        '<text x="232" y="58" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">P: Kp = 18</text>' +
        '<rect x="176" y="77" width="112" height="24" rx="4" fill="#211b10" stroke="#fbbf24" stroke-width="1.4"/>' +
        '<text x="232" y="93" font-size="10.5" font-weight="400" fill="#fbbf24" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">I: Ki=45 (AW)</text>' +
        '<rect x="176" y="112" width="112" height="24" rx="4" fill="#1b1529" stroke="#a78bfa" stroke-width="1.4"/>' +
        '<text x="232" y="128" font-size="10.5" font-weight="400" fill="#a78bfa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">D: -Kd=0.8</text>' +
        '<line x1="288" y1="54" x2="316" y2="54" stroke="#60a5fa" stroke-width="1.5"/>' +
        '<line x1="288" y1="89" x2="302" y2="89" stroke="#fbbf24" stroke-width="1.5" marker-end="url(#arrA)"/>' +
        '<line x1="288" y1="124" x2="316" y2="124" stroke="#a78bfa" stroke-width="1.5"/>' +
        '<line x1="316" y1="54" x2="316" y2="73" stroke="#60a5fa" stroke-width="1.5" marker-end="url(#arrB)"/>' +
        '<line x1="316" y1="124" x2="316" y2="105" stroke="#a78bfa" stroke-width="1.5" marker-end="url(#arrP)"/>' +
        '<circle cx="316" cy="89" r="14" fill="#101016" stroke="#4ade80" stroke-width="1.6"/>' +
        '<text x="316" y="93" font-size="12" font-weight="700" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">+</text>' +
        '<line x1="330" y1="89" x2="352" y2="89" stroke="#4ade80" stroke-width="1.6" marker-end="url(#arrG)"/>' +
        '<rect x="354" y="72" width="84" height="34" rx="4" fill="#101016" stroke="#f87171" stroke-width="1.4"/>' +
        '<text x="396" y="86" font-size="10.5" font-weight="400" fill="#f87171" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Clamp</text>' +
        '<text x="396" y="99" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">+/-100%</text>' +
        '<path d="M 396,72 L 396,38 L 232,38 L 298,38 L 298,82 L 288,82" fill="none" stroke="#f87171" stroke-width="1.1" stroke-dasharray="3 3" marker-end="url(#arrR)"/>' +
        '<text x="348" y="49" font-size="10.5" font-weight="400" fill="#f87171" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">freeze I</text>' +
        '<line x1="438" y1="89" x2="466" y2="89" stroke="#4ade80" stroke-width="1.6" marker-end="url(#arrG)"/>' +
        '<rect x="468" y="68" width="122" height="42" rx="6" fill="#101f19" stroke="#4ade80" stroke-width="1.6"/>' +
        '<text x="529" y="86" font-size="10.5" font-weight="600" fill="#f4f4f6" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif">Motor + Wheel</text>' +
        '<text x="529" y="100" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">dt = 0.02 s</text>' +
        '<line x1="590" y1="89" x2="656" y2="89" stroke="#4ade80" stroke-width="2" marker-end="url(#arrG)"/>' +
        '<text x="664" y="93" font-size="10.5" font-weight="600" fill="#4ade80" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">y(t)</text>' +
        '<circle cx="622" cy="89" r="3.5" fill="#4ade80"/>' +
        '<path d="M 622,89 L 622,150 L 96,150 L 96,105" fill="none" stroke="#a1a1aa" stroke-width="1.6" marker-end="url(#arrM)"/>' +
        '<text x="380" y="146" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Encoder Feedback (50 Hz)</text>' +
        '<path d="M 146,150 L 146,124 L 174,124" fill="none" stroke="#a78bfa" stroke-width="1.3" stroke-dasharray="3 3" marker-end="url(#arrP)"/>' +
        '<text x="138" y="142" font-size="10.5" font-weight="400" fill="#a78bfa" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">meas</text>' +
        '<line x1="66" y1="258" x2="496" y2="258" stroke="#a1a1aa" stroke-width="1.2"/>' +
        '<line x1="66" y1="258" x2="66" y2="174" stroke="#a1a1aa" stroke-width="1.2"/>' +
        '<line x1="66" y1="198" x2="496" y2="198" stroke="#fbbf24" stroke-width="1.3" stroke-dasharray="5 4"/>' +
        '<text x="58" y="202" font-size="10.5" font-weight="400" fill="#fbbf24" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">1.0</text>' +
        '<text x="58" y="262" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">0.0</text>' +
        '<text x="504" y="202" font-size="10.5" font-weight="400" fill="#fbbf24" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Target</text>' +
        '<polyline points="66.0,258.0 72.7,254.5 79.4,251.3 86.2,248.4 92.9,245.7 99.6,243.2 106.3,240.9 113.0,238.8 119.8,236.9 126.5,235.1 133.2,233.4 139.9,231.9 146.6,230.6 153.3,229.3 160.1,228.1 166.8,227.1 173.5,226.1 180.2,225.2 186.9,224.3 193.7,223.6 200.4,222.9 207.1,222.2 213.8,221.6 220.5,221.1 227.2,220.6 234.0,220.1 240.7,219.7 247.4,219.3 254.1,218.9 260.8,218.6 267.6,218.3 274.3,218.0 281.0,217.7 287.7,217.5 294.4,217.3 301.2,217.1 307.9,216.9 314.6,216.7 321.3,216.6 328.0,216.4 334.8,216.3 341.5,216.2 348.2,216.1 354.9,216.0 361.6,215.9 368.3,215.8 375.1,215.7 381.8,215.6 388.5,215.6 395.2,215.5 401.9,215.4 408.7,215.4 415.4,215.3 422.1,215.3 428.8,215.3 435.5,215.2 442.2,215.2 449.0,215.2 455.7,215.1 462.4,215.1 469.1,215.1 475.8,215.1 482.6,215.0 489.3,215.0 496.0,215.0" fill="none" stroke="#f87171" stroke-width="1.8" stroke-dasharray="4 3"/>' +
        '<polyline points="66.0,258.0 72.7,257.1 79.4,254.7 86.2,251.1 92.9,246.7 99.6,241.7 106.3,236.5 113.0,231.2 119.8,226.0 126.5,221.1 133.2,216.4 139.9,212.2 146.6,208.4 153.3,205.0 160.1,202.2 166.8,199.7 173.5,197.7 180.2,196.2 186.9,194.9 193.7,194.1 200.4,193.5 207.1,193.1 213.8,193.0 220.5,193.0 227.2,193.2 234.0,193.5 240.7,193.8 247.4,194.2 254.1,194.7 260.8,195.1 267.6,195.6 274.3,196.0 281.0,196.4 287.7,196.7 294.4,197.1 301.2,197.3 307.9,197.6 314.6,197.8 321.3,198.0 328.0,198.1 334.8,198.2 341.5,198.3 348.2,198.4 354.9,198.4 361.6,198.4 368.3,198.4 375.1,198.4 381.8,198.4 388.5,198.4 395.2,198.3 401.9,198.3 408.7,198.2 415.4,198.2 422.1,198.2 428.8,198.1 435.5,198.1 442.2,198.1 449.0,198.1 455.7,198.0 462.4,198.0 469.1,198.0 475.8,198.0 482.6,198.0 489.3,198.0 496.0,198.0" fill="none" stroke="#4ade80" stroke-width="2.4"/>' +
        '<text x="520" y="212" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Closed-loop PID</text>' +
        '<text x="520" y="228" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Overshoot: 8.3% (&lt;10%)</text>' +
        '<text x="520" y="246" font-size="10.5" font-weight="400" fill="#f87171" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Open-loop droop</text>' +
        '<text x="520" y="262" font-size="10.5" font-weight="400" fill="#64748b" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Steady-state error</text>' +
        '<text x="281.0" y="278" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Time (s) | 0 -&gt; 1.0 rad/s step at dt=0.02 s</text>' +
        '</svg>',
      legend: [{ label: "Gains / Rate", value: "Kp=18, Ki=45, Kd=0.8 @ 50 Hz" }, { label: "Derivative", value: "On measurement (no setpoint kick)" }, { label: "Anti-Windup", value: "Freeze I when PWM saturates" }, { label: "Step Target", value: "<10% overshoot, <3% ss error" }],
      caption: "Derivative-on-measurement removes setpoint spikes, while conditional anti-windup prevents runaway surges after stalls or saturation."
    },
    rob_ch05_l05: {
      title: "Differential-Drive Kinematics & ICC Frame",
      kind: "Kinematics Diagram",
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 300">' +
        '<defs>' +
        '<pattern id="bpgrid" width="30" height="30" patternUnits="userSpaceOnUse">' +
        '<path d="M 30 0 L 0 0 0 30" fill="none" stroke="#15151c" stroke-width="1"/>' +
        '</pattern>' +
        '<marker id="arrB" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#60a5fa"/>' +
        '</marker>' +
        '<marker id="arrG" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#4ade80"/>' +
        '</marker>' +
        '<marker id="arrA" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#fbbf24"/>' +
        '</marker>' +
        '<marker id="arrR" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#f87171"/>' +
        '</marker>' +
        '<marker id="arrP" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a78bfa"/>' +
        '</marker>' +
        '<marker id="arrM" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a1a1aa"/>' +
        '</marker>' +
        '</defs>' +
        '<rect width="720" height="300" fill="#09090d"/>' +
        '<rect width="720" height="300" fill="url(#bpgrid)"/>' +
        '<line x1="20" y1="30" x2="700" y2="30" stroke="#242430" stroke-width="1"/>' +
        '<text x="24" y="22" font-size="11.5" font-weight="600" fill="#f4f4f6" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">DIFFERENTIAL-DRIVE KINEMATICS, TRACK L &amp; ICC ARC</text>' +
        '<text x="696" y="22" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">CH 5.5</text>' +
        '<line x1="68" y1="246" x2="120" y2="246" stroke="#f87171" stroke-width="1.8" marker-end="url(#arrR)"/>' +
        '<line x1="68" y1="246" x2="68" y2="194" stroke="#4ade80" stroke-width="1.8" marker-end="url(#arrG)"/>' +
        '<text x="126" y="250" font-size="10.5" font-weight="400" fill="#f87171" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Xg</text>' +
        '<text x="64" y="188" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Yg</text>' +
        '<circle cx="148" cy="82" r="5" fill="#a78bfa"/>' +
        '<text x="148" y="70" font-size="10.5" font-weight="400" fill="#a78bfa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">ICC (turn center)</text>' +
        '<path d="M 168.3,226.6 A 146,146 0 0 0 286.9,127.1" fill="none" stroke="#a78bfa" stroke-width="1.6" stroke-dasharray="5 4" marker-end="url(#arrP)"/>' +
        '<line x1="148" y1="82" x2="237.9" y2="197.0" stroke="#a78bfa" stroke-width="1.2" stroke-dasharray="3 3"/>' +
        '<text x="170.94328769877305" y="127.52478501329071" font-size="10.5" font-weight="400" fill="#a78bfa" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">R = 0.80 m</text>' +
        '<polygon points="230.5,246.0 287.2,201.7 245.3,148.1 188.6,192.4" fill="#141c2b" stroke="#60a5fa" stroke-width="1.8"/>' +
        '<polygon points="207.4,184.0 232.6,164.3 224.0,153.3 198.8,173.0" fill="#16283d" stroke="#60a5fa" stroke-width="1.6"/>' +
        '<polygon points="251.8,240.8 277.0,221.1 268.3,210.1 243.1,229.8" fill="#122b20" stroke="#4ade80" stroke-width="1.6"/>' +
        '<circle cx="217.4" cy="213.1" r="5" fill="#a1a1aa"/>' +
        '<line x1="215.7" y1="168.7" x2="252.0" y2="140.4" stroke="#60a5fa" stroke-width="2.2" marker-end="url(#arrB)"/>' +
        '<line x1="260.1" y1="225.4" x2="310.5" y2="186.0" stroke="#4ade80" stroke-width="2.2" marker-end="url(#arrG)"/>' +
        '<text x="257.547278458945" y="127.12943208110784" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">v_l=0.35</text>' +
        '<text x="318.4830767401" y="190.01562273558127" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">v_r=0.45</text>' +
        '<line x1="198.4" y1="182.2" x2="242.7" y2="239.0" stroke="#fbbf24" stroke-width="1.4" marker-start="url(#arrA)" marker-end="url(#arrA)"/>' +
        '<text x="209.51818826770412" y="233.21338313830512" font-size="10.5" font-weight="400" fill="#fbbf24" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">L=0.20 m</text>' +
        '<line x1="237.9" y1="197.0" x2="260.0" y2="179.8" stroke="#f87171" stroke-width="1.6" marker-end="url(#arrR)"/>' +
        '<line x1="237.9" y1="197.0" x2="223.1" y2="178.1" stroke="#4ade80" stroke-width="1.6" marker-end="url(#arrG)"/>' +
        '<circle cx="237.9" cy="197.0" r="3.5" fill="#f4f4f6"/>' +
        '<text x="238" y="274" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Midpoint pose update cuts curved-arc drift</text>' +
        '<rect x="442" y="46" width="256" height="226" rx="8" fill="#101016" stroke="#242430" stroke-width="1"/>' +
        '<text x="458" y="70" font-size="10.5" font-weight="600" fill="#60a5fa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">KINEMATICS (L = 0.20 m)</text>' +
        '<text x="458" y="94" font-size="10.5" font-weight="600" fill="#f4f4f6" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">Inverse (cmd -&gt; wheels):</text>' +
        '<text x="458" y="112" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">v_l = v - (w * L) / 2</text>' +
        '<text x="458" y="128" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">v_r = v + (w * L) / 2</text>' +
        '<line x1="458" y1="142" x2="682" y2="142" stroke="#242430" stroke-width="1"/>' +
        '<text x="458" y="162" font-size="10.5" font-weight="600" fill="#f4f4f6" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">Forward (wheels -&gt; body):</text>' +
        '<text x="458" y="180" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">v = (v_r + v_l)/2 = 0.40 m/s</text>' +
        '<text x="458" y="196" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">w = (v_r - v_l)/L = 0.50 rad/s</text>' +
        '<line x1="458" y1="210" x2="682" y2="210" stroke="#242430" stroke-width="1"/>' +
        '<text x="458" y="230" font-size="10.5" font-weight="600" fill="#fbbf24" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">Midpoint (dt = 0.10 s):</text>' +
        '<text x="458" y="248" font-size="10.5" font-weight="400" fill="#fbbf24" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">x += ds * cos(th + dth/2)</text>' +
        '<text x="458" y="264" font-size="10.5" font-weight="400" fill="#a78bfa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">wrap(th) in [-pi, +pi]</text>' +
        '</svg>',
      legend: [{ label: "Track Width", value: "L = 0.20 m (tire center-center)" }, { label: "Test Arc", value: "v=0.40 m/s, w=0.50 rad/s -> R=0.80 m" }, { label: "Wheel Speeds", value: "v_l = 0.35 m/s, v_r = 0.45 m/s" }, { label: "Integration", value: "Midpoint + [-pi, +pi] angle wrap" }],
      caption: "Velocity difference between left and right tyres sets turn curvature around the ICC; midpoint integration keeps pose drift low on curved arcs."
    },
    rob_ch05_l06: {
      title: "Layered Safety Stack & Watchdog Cutoff",
      kind: "Architecture Blueprint",
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 300">' +
        '<defs>' +
        '<pattern id="bpgrid" width="30" height="30" patternUnits="userSpaceOnUse">' +
        '<path d="M 30 0 L 0 0 0 30" fill="none" stroke="#15151c" stroke-width="1"/>' +
        '</pattern>' +
        '<marker id="arrB" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#60a5fa"/>' +
        '</marker>' +
        '<marker id="arrG" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#4ade80"/>' +
        '</marker>' +
        '<marker id="arrA" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#fbbf24"/>' +
        '</marker>' +
        '<marker id="arrR" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#f87171"/>' +
        '</marker>' +
        '<marker id="arrP" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a78bfa"/>' +
        '</marker>' +
        '<marker id="arrM" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a1a1aa"/>' +
        '</marker>' +
        '</defs>' +
        '<rect width="720" height="300" fill="#09090d"/>' +
        '<rect width="720" height="300" fill="url(#bpgrid)"/>' +
        '<line x1="20" y1="30" x2="700" y2="30" stroke="#242430" stroke-width="1"/>' +
        '<text x="24" y="22" font-size="11.5" font-weight="600" fill="#f4f4f6" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">LAYERED ROVER SAFETY STACK &amp; WATCHDOG TIMING</text>' +
        '<text x="696" y="22" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">CH 5.6</text>' +
        '<rect x="28" y="52" width="256" height="36" rx="6" fill="#101016" stroke="#4ade80" stroke-width="1.5"/>' +
        '<text x="40" y="68" font-size="10.5" font-weight="600" fill="#4ade80" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">L4: Teleop + Slew Limit</text>' +
        '<text x="40" y="81" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Wi-Fi / BLE 10 Hz</text>' +
        '<rect x="28" y="98" width="256" height="36" rx="6" fill="#101016" stroke="#60a5fa" stroke-width="1.5"/>' +
        '<text x="40" y="114" font-size="10.5" font-weight="600" fill="#60a5fa" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">L3: Obstacle Stop Gate</text>' +
        '<text x="40" y="127" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">ToF / US &lt; 0.35 m -&gt; v &lt;= 0</text>' +
        '<rect x="28" y="144" width="256" height="36" rx="6" fill="#101016" stroke="#fbbf24" stroke-width="1.5"/>' +
        '<text x="40" y="160" font-size="10.5" font-weight="600" fill="#fbbf24" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">L2: Command Watchdog</text>' +
        '<text x="40" y="173" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">350 ms silence -&gt; zero cmd</text>' +
        '<rect x="28" y="190" width="256" height="36" rx="6" fill="#101016" stroke="#f87171" stroke-width="1.5"/>' +
        '<text x="40" y="206" font-size="10.5" font-weight="600" fill="#f87171" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">L1: Hardware E-Stop</text>' +
        '<text x="40" y="219" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Relay cuts +12 V rail</text>' +
        '<line x1="156" y1="88" x2="156" y2="98" stroke="#a1a1aa" stroke-width="1.4" marker-end="url(#arrM)"/>' +
        '<line x1="156" y1="134" x2="156" y2="144" stroke="#a1a1aa" stroke-width="1.4" marker-end="url(#arrM)"/>' +
        '<line x1="156" y1="180" x2="156" y2="190" stroke="#a1a1aa" stroke-width="1.4" marker-end="url(#arrM)"/>' +
        '<rect x="54" y="244" width="44" height="24" rx="4" fill="#131c2e" stroke="#60a5fa" stroke-width="1.4"/>' +
        '<path d="M 98,250 L 188,232 A 92,92 0 0 1 188,280 L 98,262 Z" fill="#60a5fa18" stroke="#60a5fa" stroke-width="1.2" stroke-dasharray="3 3"/>' +
        '<line x1="188" y1="234" x2="188" y2="278" stroke="#f87171" stroke-width="2.2"/>' +
        '<text x="200" y="252" font-size="10.5" font-weight="600" fill="#f87171" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">0.35 m</text>' +
        '<text x="200" y="267" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Hard Stop</text>' +
        '<line x1="300" y1="208" x2="322" y2="208" stroke="#f87171" stroke-width="2"/>' +
        '<line x1="322" y1="208" x2="344" y2="195" stroke="#f87171" stroke-width="2"/>' +
        '<circle cx="322" cy="208" r="3" fill="#f87171"/>' +
        '<circle cx="348" cy="208" r="3" fill="#f87171"/>' +
        '<line x1="348" y1="208" x2="376" y2="208" stroke="#f87171" stroke-width="2" marker-end="url(#arrR)"/>' +
        '<text x="338" y="226" font-size="10.5" font-weight="400" fill="#f87171" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">E-Stop</text>' +
        '<rect x="396" y="46" width="302" height="226" rx="8" fill="#101016" stroke="#242430" stroke-width="1"/>' +
        '<text x="412" y="68" font-size="10.5" font-weight="600" fill="#fbbf24" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">WATCHDOG CUTOFF TIMING (50 Hz)</text>' +
        '<text x="412" y="92" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">CMD</text>' +
        '<line x1="450" y1="100" x2="682" y2="100" stroke="#222230" stroke-width="1"/>' +
        '<polyline points="458,100 458,82 464,82 464,100" fill="none" stroke="#4ade80" stroke-width="2"/>' +
        '<polyline points="486,100 486,82 492,82 492,100" fill="none" stroke="#4ade80" stroke-width="2"/>' +
        '<polyline points="514,100 514,82 520,82 520,100" fill="none" stroke="#4ade80" stroke-width="2"/>' +
        '<text x="566" y="91" font-size="10.5" font-weight="400" fill="#f87171" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Wi-Fi lost</text>' +
        '<line x1="520" y1="78" x2="520" y2="216" stroke="#a1a1aa" stroke-width="1" stroke-dasharray="3 3"/>' +
        '<line x1="604" y1="78" x2="604" y2="216" stroke="#f87171" stroke-width="1.4" stroke-dasharray="4 3"/>' +
        '<line x1="520" y1="120" x2="604" y2="120" stroke="#fbbf24" stroke-width="1.5" marker-start="url(#arrA)" marker-end="url(#arrA)"/>' +
        '<text x="562" y="114" font-size="10.5" font-weight="400" fill="#fbbf24" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">350 ms</text>' +
        '<text x="412" y="166" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">VEL</text>' +
        '<line x1="450" y1="194" x2="682" y2="194" stroke="#222230" stroke-width="1"/>' +
        '<polyline points="450,152 604,152 622,194 678,194" fill="none" stroke="#60a5fa" stroke-width="2.4"/>' +
        '<text x="526" y="146" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">0.50 m/s</text>' +
        '<text x="640" y="180" font-size="10.5" font-weight="400" fill="#f87171" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">brake</text>' +
        '<text x="412" y="232" font-size="10.5" font-weight="400" fill="#f4f4f6" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Travel: 17.5 cm + 5 cm = 22.5 cm</text>' +
        '<line x1="412" y1="248" x2="558" y2="248" stroke="#fbbf24" stroke-width="8"/>' +
        '<line x1="558" y1="248" x2="604" y2="248" stroke="#f87171" stroke-width="8"/>' +
        '<line x1="604" y1="248" x2="678" y2="248" stroke="#4ade80" stroke-width="8"/>' +
        '<text x="485" y="265" font-size="10.5" font-weight="400" fill="#fbbf24" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">timeout</text>' +
        '<text x="581" y="265" font-size="10.5" font-weight="400" fill="#f87171" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">stop</text>' +
        '<text x="641" y="265" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">12.5 cm</text>' +
        '</svg>',
      legend: [{ label: "Layer 1", value: "Hardware E-stop cuts +12 V rail" }, { label: "Watchdog", value: "350 ms timeout (10 Hz cmd rate)" }, { label: "Stop Gate", value: "0.35 m front cone (12.5 cm buffer)" }, { label: "Re-Arm", value: "Explicit neutral (0, 0) required" }],
      caption: "Simpler lower safety layers always override remote teleop, halting the rover inside 22.5 cm after Wi-Fi loss with a 12.5 cm safety margin."
    },
    rob_ch06_l01: {
      title: "Headless Linux SBC, SSH & systemd Supervision",
      kind: "Architecture Blueprint",
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 300">' +
        '<defs>' +
        '<pattern id="bpgrid" width="30" height="30" patternUnits="userSpaceOnUse">' +
        '<path d="M 30 0 L 0 0 0 30" fill="none" stroke="#15151c" stroke-width="1"/>' +
        '</pattern>' +
        '<marker id="arrB" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#60a5fa"/>' +
        '</marker>' +
        '<marker id="arrG" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#4ade80"/>' +
        '</marker>' +
        '<marker id="arrA" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#fbbf24"/>' +
        '</marker>' +
        '<marker id="arrR" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#f87171"/>' +
        '</marker>' +
        '<marker id="arrP" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a78bfa"/>' +
        '</marker>' +
        '<marker id="arrM" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a1a1aa"/>' +
        '</marker>' +
        '</defs>' +
        '<rect width="720" height="300" fill="#09090d"/>' +
        '<rect width="720" height="300" fill="url(#bpgrid)"/>' +
        '<line x1="20" y1="30" x2="700" y2="30" stroke="#242430" stroke-width="1"/>' +
        '<text x="24" y="22" font-size="11.5" font-weight="600" fill="#f4f4f6" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">HEADLESS LINUX SBC, SSH LAN &amp; SYSTEMD SUPERVISION</text>' +
        '<text x="696" y="22" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">CH 6.1</text>' +
        '<rect x="28" y="96" width="118" height="78" rx="7" fill="#101016" stroke="#60a5fa" stroke-width="1.6"/>' +
        '<line x1="38" y1="158" x2="136" y2="158" stroke="#60a5fa" stroke-width="2"/>' +
        '<text x="87" y="122" font-size="11" font-weight="600" fill="#f4f4f6" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif">Dev Laptop</text>' +
        '<text x="87" y="139" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Ed25519 Key</text>' +
        '<text x="87" y="192" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">ssh robot1.local</text>' +
        '<line x1="146" y1="135" x2="254" y2="135" stroke="#4ade80" stroke-width="2" marker-end="url(#arrG)"/>' +
        '<path d="M 182,116 A 10,10 0 0 1 202,116" fill="none" stroke="#4ade80" stroke-width="1.2" opacity="0.7"/>' +
        '<path d="M 174,116 A 18,18 0 0 1 210,116" fill="none" stroke="#4ade80" stroke-width="1.2" opacity="0.7"/>' +
        '<path d="M 166,116 A 26,26 0 0 1 218,116" fill="none" stroke="#4ade80" stroke-width="1.2" opacity="0.7"/>' +
        '<text x="198" y="152" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">SSH / LAN</text>' +
        '<rect x="256" y="48" width="436" height="218" rx="9" fill="#0e0e14" stroke="#a78bfa" stroke-width="1.6"/>' +
        '<text x="274" y="68" font-size="10.5" font-weight="600" fill="#a78bfa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">LINUX SBC (Pi 5 / Orin)  |  ROS_DOMAIN_ID=17</text>' +
        '<rect x="278" y="88" width="150" height="62" rx="6" fill="#101016" stroke="#fbbf24" stroke-width="1.5"/>' +
        '<text x="353" y="108" font-size="11" font-weight="600" fill="#fbbf24" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">systemd (PID 1)</text>' +
        '<text x="353" y="124" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Restart=on-failure</text>' +
        '<text x="353" y="139" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">RestartSec=3 s</text>' +
        '<rect x="468" y="84" width="202" height="72" rx="6" fill="#111d20" stroke="#4ade80" stroke-width="1.6"/>' +
        '<text x="569" y="104" font-size="10.5" font-weight="600" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">rover-bringup.service</text>' +
        '<text x="569" y="120" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">User=robot (dialout)</text>' +
        '<text x="569" y="136" font-size="10.5" font-weight="400" fill="#f4f4f6" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">exec ros2 launch ...</text>' +
        '<line x1="428" y1="112" x2="466" y2="112" stroke="#4ade80" stroke-width="1.8" marker-end="url(#arrG)"/>' +
        '<path d="M 569,156 C 569,182 353,182 353,152" fill="none" stroke="#f87171" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#arrR)"/>' +
        '<text x="462" y="189" font-size="10.5" font-weight="400" fill="#f87171" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">kill -9 -&gt; auto restart (5/60s cap)</text>' +
        '<path d="M 284,212 A 64,10 0 0 1 412,212 L 412,246 A 64,10 0 0 1 284,246 Z" fill="#101016" stroke="#60a5fa" stroke-width="1.4"/>' +
        '<ellipse cx="348" cy="212" rx="64" ry="10" fill="#141c2b" stroke="#60a5fa" stroke-width="1.4"/>' +
        '<text x="348" y="236" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">journalctl -f</text>' +
        '<line x1="348" y1="150" x2="348" y2="200" stroke="#60a5fa" stroke-width="1.4" marker-end="url(#arrB)"/>' +
        '<rect x="492" y="206" width="160" height="44" rx="6" fill="#101016" stroke="#60a5fa" stroke-width="1.4"/>' +
        '<text x="572" y="226" font-size="10.5" font-weight="400" fill="#f4f4f6" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">/dev/ttyUSB0</text>' +
        '<text x="572" y="241" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">ESP32 (dialout)</text>' +
        '<line x1="600" y1="156" x2="600" y2="204" stroke="#60a5fa" stroke-width="1.5" marker-start="url(#arrB)" marker-end="url(#arrB)"/>' +
        '<text x="614" y="182" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">UART</text>' +
        '<polyline points="424,236 436,236 436,222 444,222 444,236 452,236 452,222 460,222 460,236 472,236" fill="none" stroke="#4ade80" stroke-width="1.4"/>' +
        '<circle cx="272" cy="64" r="3" fill="#4ade80"/>' +
        '<circle cx="282" cy="64" r="3" fill="#fbbf24"/>' +
        '<circle cx="292" cy="64" r="3" fill="#60a5fa"/>' +
        '<line x1="28" y1="268" x2="692" y2="268" stroke="#242430" stroke-width="1"/>' +
        '<path d="M 80,118 L 80,104 A 7,7 0 0 1 94,104 L 94,118" fill="none" stroke="#60a5fa" stroke-width="1.5"/>' +
        '<circle cx="87" cy="112" r="2" fill="#60a5fa"/>' +
        '<text x="360" y="282" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">exec passes SIGTERM straight to ROS 2 for clean motor stop</text>' +
        '</svg>',
      legend: [{ label: "Remote Access", value: "Ed25519 SSH + robot1.local mDNS" }, { label: "Supervisor", value: "systemd Restart=on-failure (3 s)" }, { label: "Isolation", value: "Unique ROS_DOMAIN_ID=17" }, { label: "Permissions", value: "Non-root User=robot + dialout" }],
      caption: "Wrapping exec ros2 launch inside a systemd unit protects against SSH SIGHUP drops, isolates DDS domains, and captures crashes in journalctl."
    },
    rob_ch06_l02: {
      title: "ROS 2 DDS Node-Topic Graph & Workspace",
      kind: "Architecture Blueprint",
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 300">' +
        '<defs>' +
        '<pattern id="bpgrid" width="30" height="30" patternUnits="userSpaceOnUse">' +
        '<path d="M 30 0 L 0 0 0 30" fill="none" stroke="#15151c" stroke-width="1"/>' +
        '</pattern>' +
        '<marker id="arrB" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#60a5fa"/>' +
        '</marker>' +
        '<marker id="arrG" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#4ade80"/>' +
        '</marker>' +
        '<marker id="arrA" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#fbbf24"/>' +
        '</marker>' +
        '<marker id="arrR" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#f87171"/>' +
        '</marker>' +
        '<marker id="arrP" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a78bfa"/>' +
        '</marker>' +
        '<marker id="arrM" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a1a1aa"/>' +
        '</marker>' +
        '</defs>' +
        '<rect width="720" height="300" fill="#09090d"/>' +
        '<rect width="720" height="300" fill="url(#bpgrid)"/>' +
        '<line x1="20" y1="30" x2="700" y2="30" stroke="#242430" stroke-width="1"/>' +
        '<text x="24" y="22" font-size="11.5" font-weight="600" fill="#f4f4f6" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">ROS 2 DECENTRALIZED DDS PUB/SUB &amp; COLCON WORKSPACE</text>' +
        '<text x="696" y="22" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">CH 6.2</text>' +
        '<ellipse cx="360" cy="126" rx="310" ry="26" fill="#111521" stroke="#60a5fa" stroke-width="1.5" stroke-dasharray="6 4"/>' +
        '<circle cx="82" cy="126" r="2.8" fill="#60a5fa" opacity="0.55"/>' +
        '<circle cx="178" cy="126" r="2.8" fill="#60a5fa" opacity="0.55"/>' +
        '<circle cx="290" cy="126" r="2.8" fill="#60a5fa" opacity="0.55"/>' +
        '<circle cx="430" cy="126" r="2.8" fill="#60a5fa" opacity="0.55"/>' +
        '<circle cx="542" cy="126" r="2.8" fill="#60a5fa" opacity="0.55"/>' +
        '<circle cx="636" cy="126" r="2.8" fill="#60a5fa" opacity="0.55"/>' +
        '<text x="360" y="130" font-size="10.5" font-weight="600" fill="#60a5fa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">DDS PEER-TO-PEER BUS  (NO roscore MASTER)</text>' +
        '<rect x="46" y="52" width="162" height="42" rx="8" fill="#101016" stroke="#4ade80" stroke-width="1.6"/>' +
        '<text x="127.0" y="70" font-size="10.5" font-weight="600" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">/speed_guard</text>' +
        '<text x="127.0" y="85" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">rclpy (10 Hz)</text>' +
        '<rect x="280" y="52" width="162" height="42" rx="8" fill="#101016" stroke="#a78bfa" stroke-width="1.6"/>' +
        '<text x="361.0" y="70" font-size="10.5" font-weight="600" fill="#a78bfa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">/lidar_driver</text>' +
        '<text x="361.0" y="85" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">rclcpp (10 Hz)</text>' +
        '<rect x="514" y="52" width="162" height="42" rx="8" fill="#101016" stroke="#fbbf24" stroke-width="1.6"/>' +
        '<text x="595.0" y="70" font-size="10.5" font-weight="600" fill="#fbbf24" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">CLI Tap (debug)</text>' +
        '<text x="595.0" y="85" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">topic hz / info -v</text>' +
        '<rect x="46" y="164" width="172" height="42" rx="8" fill="#101016" stroke="#4ade80" stroke-width="1.6"/>' +
        '<text x="132.0" y="182" font-size="10.5" font-weight="600" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">/wheel_logger</text>' +
        '<text x="132.0" y="197" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">rclpy subscriber</text>' +
        '<rect x="274" y="164" width="172" height="42" rx="8" fill="#101016" stroke="#60a5fa" stroke-width="1.6"/>' +
        '<text x="360.0" y="182" font-size="10.5" font-weight="600" fill="#60a5fa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">/motor_bridge</text>' +
        '<text x="360.0" y="197" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">rclcpp (50 Hz)</text>' +
        '<rect x="502" y="164" width="172" height="42" rx="8" fill="#101016" stroke="#f87171" stroke-width="1.6"/>' +
        '<text x="588.0" y="182" font-size="10.5" font-weight="600" fill="#f87171" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">/safety_monitor</text>' +
        '<text x="588.0" y="197" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">checks /odom</text>' +
        '<line x1="127" y1="94" x2="127" y2="112" stroke="#4ade80" stroke-width="1.8" marker-end="url(#arrG)"/>' +
        '<text x="136" y="106" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">/cmd_vel</text>' +
        '<line x1="361" y1="94" x2="361" y2="112" stroke="#a78bfa" stroke-width="1.8" marker-end="url(#arrP)"/>' +
        '<text x="370" y="106" font-size="10.5" font-weight="400" fill="#a78bfa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">/scan</text>' +
        '<line x1="595" y1="112" x2="595" y2="96" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="3 3" marker-end="url(#arrA)"/>' +
        '<line x1="132" y1="142" x2="132" y2="162" stroke="#4ade80" stroke-width="1.8" marker-end="url(#arrG)"/>' +
        '<path d="M 190,144 L 310,164" fill="none" stroke="#4ade80" stroke-width="1.5" marker-end="url(#arrG)"/>' +
        '<line x1="360" y1="142" x2="360" y2="162" stroke="#60a5fa" stroke-width="1.8" marker-end="url(#arrB)"/>' +
        '<line x1="588" y1="142" x2="588" y2="162" stroke="#f87171" stroke-width="1.8" marker-end="url(#arrR)"/>' +
        '<text x="484" y="157" font-size="10.5" font-weight="400" fill="#f87171" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">/odom</text>' +
        '<rect x="28" y="224" width="664" height="58" rx="6" fill="#101016" stroke="#242430" stroke-width="1"/>' +
        '<text x="42" y="244" font-size="10.5" font-weight="600" fill="#60a5fa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">~/ros2_ws/src/rover_basics</text>' +
        '<line x1="42" y1="252" x2="650" y2="252" stroke="#242430" stroke-width="1"/>' +
        '<circle cx="46" cy="267" r="3" fill="#4ade80"/>' +
        '<text x="54" y="271" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">package.xml</text>' +
        '<circle cx="166" cy="267" r="3" fill="#4ade80"/>' +
        '<text x="174" y="271" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">setup.py</text>' +
        '<circle cx="272" cy="267" r="3" fill="#4ade80"/>' +
        '<text x="280" y="271" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">ament_python / cmake</text>' +
        '<circle cx="460" cy="267" r="3" fill="#4ade80"/>' +
        '<text x="468" y="271" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">colcon build --symlink-install</text>' +
        '</svg>',
      legend: [{ label: "Discovery", value: "Decentralized DDS (no roscore)" }, { label: "Message Types", value: "Twist (/cmd_vel), LaserScan, Odometry" }, { label: "Build Tool", value: "colcon build --symlink-install" }, { label: "Inspect CLI", value: "ros2 topic hz / info -v" }],
      caption: "Independent ROS 2 nodes communicate over typed DDS topics so Python orchestration and C++ control loops decouple cleanly."
    },
    rob_ch06_l03: {
      title: "ROS 2 Action Lifecycle & QoS Reliability",
      kind: "Architecture Blueprint",
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 300">' +
        '<defs>' +
        '<pattern id="bpgrid" width="30" height="30" patternUnits="userSpaceOnUse">' +
        '<path d="M 30 0 L 0 0 0 30" fill="none" stroke="#15151c" stroke-width="1"/>' +
        '</pattern>' +
        '<marker id="arrB" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#60a5fa"/>' +
        '</marker>' +
        '<marker id="arrG" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#4ade80"/>' +
        '</marker>' +
        '<marker id="arrA" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#fbbf24"/>' +
        '</marker>' +
        '<marker id="arrR" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#f87171"/>' +
        '</marker>' +
        '<marker id="arrP" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a78bfa"/>' +
        '</marker>' +
        '<marker id="arrM" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a1a1aa"/>' +
        '</marker>' +
        '</defs>' +
        '<rect width="720" height="300" fill="#09090d"/>' +
        '<rect width="720" height="300" fill="url(#bpgrid)"/>' +
        '<line x1="20" y1="30" x2="700" y2="30" stroke="#242430" stroke-width="1"/>' +
        '<text x="24" y="22" font-size="11.5" font-weight="600" fill="#f4f4f6" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">ROS 2 ACTION STATE MACHINE &amp; QOS PACKET TIMELINE</text>' +
        '<text x="696" y="22" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">CH 6.3</text>' +
        '<rect x="36" y="68" width="86" height="34" rx="14" fill="#101016" stroke="#a1a1aa" stroke-width="1.6"/>' +
        '<text x="79.0" y="89.0" font-size="10.5" font-weight="600" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">GOAL</text>' +
        '<rect x="158" y="68" width="104" height="34" rx="14" fill="#101016" stroke="#60a5fa" stroke-width="1.6"/>' +
        '<text x="210.0" y="89.0" font-size="10.5" font-weight="600" fill="#60a5fa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">ACCEPTED</text>' +
        '<rect x="298" y="68" width="118" height="34" rx="14" fill="#101016" stroke="#4ade80" stroke-width="1.6"/>' +
        '<text x="357.0" y="89.0" font-size="10.5" font-weight="600" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">EXECUTING</text>' +
        '<rect x="466" y="48" width="112" height="30" rx="14" fill="#101016" stroke="#4ade80" stroke-width="1.6"/>' +
        '<text x="522.0" y="67.0" font-size="10.5" font-weight="600" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">SUCCEEDED</text>' +
        '<rect x="466" y="88" width="104" height="30" rx="14" fill="#101016" stroke="#fbbf24" stroke-width="1.6"/>' +
        '<text x="518.0" y="107.0" font-size="10.5" font-weight="600" fill="#fbbf24" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">CANCELING</text>' +
        '<rect x="596" y="88" width="96" height="30" rx="14" fill="#101016" stroke="#f87171" stroke-width="1.6"/>' +
        '<text x="644.0" y="107.0" font-size="10.5" font-weight="600" fill="#f87171" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">CANCELED</text>' +
        '<line x1="122" y1="85" x2="156" y2="85" stroke="#60a5fa" stroke-width="1.6" marker-end="url(#arrB)"/>' +
        '<line x1="262" y1="85" x2="296" y2="85" stroke="#4ade80" stroke-width="1.6" marker-end="url(#arrG)"/>' +
        '<path d="M 416,78 L 464,63" fill="none" stroke="#4ade80" stroke-width="1.6" marker-end="url(#arrG)"/>' +
        '<path d="M 416,92 L 464,103" fill="none" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#arrA)"/>' +
        '<line x1="570" y1="103" x2="594" y2="103" stroke="#f87171" stroke-width="1.6" marker-end="url(#arrR)"/>' +
        '<path d="M 380,102 C 380,136 334,136 334,104" fill="none" stroke="#a78bfa" stroke-width="1.5" marker-end="url(#arrP)"/>' +
        '<text x="357" y="147" font-size="10.5" font-weight="400" fill="#a78bfa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Feedback 0.5 s: 0.25, 0.50 m</text>' +
        '<text x="644" y="134" font-size="10.5" font-weight="400" fill="#f87171" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">v = 0 stop</text>' +
        '<line x1="24" y1="162" x2="696" y2="162" stroke="#242430" stroke-width="1"/>' +
        '<text x="28" y="192" font-size="10.5" font-weight="600" fill="#60a5fa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">RELIABLE</text>' +
        '<text x="28" y="206" font-size="10.5" font-weight="400" fill="#64748b" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">(maps, stop)</text>' +
        '<line x1="138" y1="196" x2="508" y2="196" stroke="#222230" stroke-width="1.5"/>' +
        '<circle cx="160" cy="196" r="5" fill="#60a5fa"/>' +
        '<text x="160" y="184" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">#1</text>' +
        '<circle cx="225" cy="196" r="5" fill="#f87171"/>' +
        '<text x="225" y="184" font-size="10.5" font-weight="400" fill="#f87171" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">X</text>' +
        '<circle cx="295" cy="196" r="5" fill="#fbbf24"/>' +
        '<text x="295" y="184" font-size="10.5" font-weight="400" fill="#fbbf24" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">retry #2</text>' +
        '<circle cx="385" cy="196" r="5" fill="#60a5fa"/>' +
        '<text x="385" y="184" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">#3</text>' +
        '<circle cx="445" cy="196" r="5" fill="#60a5fa"/>' +
        '<text x="445" y="184" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">#4</text>' +
        '<path d="M 225,191 C 245,168 275,168 295,191" fill="none" stroke="#fbbf24" stroke-width="1.2" stroke-dasharray="3 2" marker-end="url(#arrA)"/>' +
        '<text x="28" y="244" font-size="10.5" font-weight="600" fill="#4ade80" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">BEST_EFFORT</text>' +
        '<text x="28" y="258" font-size="10.5" font-weight="400" fill="#64748b" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">(LiDAR, cam)</text>' +
        '<line x1="138" y1="248" x2="508" y2="248" stroke="#222230" stroke-width="1.5"/>' +
        '<circle cx="160" cy="248" r="5" fill="#4ade80"/>' +
        '<text x="160" y="236" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">#1</text>' +
        '<circle cx="225" cy="248" r="5" fill="#f87171"/>' +
        '<text x="225" y="236" font-size="10.5" font-weight="400" fill="#f87171" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">drop</text>' +
        '<circle cx="295" cy="248" r="5" fill="#4ade80"/>' +
        '<text x="295" y="236" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">#3 fresh</text>' +
        '<circle cx="375" cy="248" r="5" fill="#4ade80"/>' +
        '<text x="375" y="236" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">#4 fresh</text>' +
        '<text x="324" y="276" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">No head-of-line stall; stale &gt;150 ms discarded</text>' +
        '<rect x="526" y="176" width="166" height="84" rx="7" fill="#211215" stroke="#f87171" stroke-width="1.4"/>' +
        '<text x="609" y="198" font-size="10.5" font-weight="600" fill="#f87171" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">QoS MISMATCH TRAP</text>' +
        '<text x="609" y="218" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">BEST_EFFORT pub</text>' +
        '<text x="609" y="234" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">+ RELIABLE sub</text>' +
        '<text x="609" y="250" font-size="10.5" font-weight="400" fill="#f87171" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">= 0 msgs silently</text>' +
        '</svg>',
      legend: [{ label: "Action Parts", value: "Goal, Feedback, Result, Cancel" }, { label: "Cancel Safety", value: "Zero velocity inside CANCELING" }, { label: "RELIABLE", value: "Retries drops (maps / commands)" }, { label: "BEST_EFFORT", value: "Drops stale frames (LiDAR / cam)" }],
      caption: "Long-running motions use cancellable Actions while QoS trades guaranteed retries against crisp real-time sensor latency."
    },
    rob_ch06_l04: {
      title: "REP-105 TF2 Tree & SE(2) Chain",
      kind: "Kinematics Diagram",
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 300">' +
        '<defs>' +
        '<pattern id="bpgrid" width="30" height="30" patternUnits="userSpaceOnUse">' +
        '<path d="M 30 0 L 0 0 0 30" fill="none" stroke="#15151c" stroke-width="1"/>' +
        '</pattern>' +
        '<marker id="arrB" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#60a5fa"/>' +
        '</marker>' +
        '<marker id="arrG" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#4ade80"/>' +
        '</marker>' +
        '<marker id="arrA" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#fbbf24"/>' +
        '</marker>' +
        '<marker id="arrR" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#f87171"/>' +
        '</marker>' +
        '<marker id="arrP" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a78bfa"/>' +
        '</marker>' +
        '<marker id="arrM" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a1a1aa"/>' +
        '</marker>' +
        '</defs>' +
        '<rect width="720" height="300" fill="#09090d"/>' +
        '<rect width="720" height="300" fill="url(#bpgrid)"/>' +
        '<line x1="20" y1="30" x2="700" y2="30" stroke="#242430" stroke-width="1"/>' +
        '<text x="24" y="22" font-size="11.5" font-weight="600" fill="#f4f4f6" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">REP-105 TF2 FRAME TREE &amp; SE(2) TRANSFORM CHAIN</text>' +
        '<text x="696" y="22" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">CH 6.4</text>' +
        '<rect x="42" y="48" width="178" height="38" rx="6" fill="#101016" stroke="#60a5fa" stroke-width="1.5"/>' +
        '<text x="54" y="65" font-size="10.5" font-weight="600" fill="#60a5fa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">map</text>' +
        '<text x="54" y="79" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">global anchor</text>' +
        '<line x1="200" y1="73" x2="212.0" y2="73.0" stroke="#f87171" stroke-width="1.8" marker-end="url(#arrR)"/>' +
        '<line x1="200" y1="73" x2="200.0" y2="61.0" stroke="#4ade80" stroke-width="1.8" marker-end="url(#arrG)"/>' +
        '<circle cx="200" cy="73" r="2.5" fill="#f4f4f6"/>' +
        '<rect x="134" y="106" width="188" height="38" rx="6" fill="#101016" stroke="#a78bfa" stroke-width="1.5"/>' +
        '<text x="146" y="123" font-size="10.5" font-weight="600" fill="#a78bfa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">odom</text>' +
        '<text x="146" y="137" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">dyn (1.0, 0.5, 0)</text>' +
        '<line x1="302" y1="131" x2="314.0" y2="131.0" stroke="#f87171" stroke-width="1.8" marker-end="url(#arrR)"/>' +
        '<line x1="302" y1="131" x2="302.0" y2="119.0" stroke="#4ade80" stroke-width="1.8" marker-end="url(#arrG)"/>' +
        '<circle cx="302" cy="131" r="2.5" fill="#f4f4f6"/>' +
        '<rect x="224" y="164" width="196" height="38" rx="6" fill="#101016" stroke="#4ade80" stroke-width="1.5"/>' +
        '<text x="236" y="181" font-size="10.5" font-weight="600" fill="#4ade80" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">base_link</text>' +
        '<text x="236" y="195" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">dyn (2.0, 0, pi/2)</text>' +
        '<line x1="400" y1="189" x2="400.0" y2="177.0" stroke="#f87171" stroke-width="1.8" marker-end="url(#arrR)"/>' +
        '<line x1="400" y1="189" x2="388.0" y2="189.0" stroke="#4ade80" stroke-width="1.8" marker-end="url(#arrG)"/>' +
        '<circle cx="400" cy="189" r="2.5" fill="#f4f4f6"/>' +
        '<rect x="42" y="228" width="170" height="38" rx="6" fill="#101016" stroke="#fbbf24" stroke-width="1.5"/>' +
        '<text x="54" y="245" font-size="10.5" font-weight="600" fill="#fbbf24" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">lidar_link</text>' +
        '<text x="54" y="259" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">static x=+0.15 m</text>' +
        '<line x1="192" y1="253" x2="192.0" y2="241.0" stroke="#f87171" stroke-width="1.8" marker-end="url(#arrR)"/>' +
        '<line x1="192" y1="253" x2="180.0" y2="253.0" stroke="#4ade80" stroke-width="1.8" marker-end="url(#arrG)"/>' +
        '<circle cx="192" cy="253" r="2.5" fill="#f4f4f6"/>' +
        '<rect x="232" y="228" width="172" height="38" rx="6" fill="#101016" stroke="#60a5fa" stroke-width="1.5"/>' +
        '<text x="244" y="245" font-size="10.5" font-weight="600" fill="#60a5fa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">camera_link</text>' +
        '<text x="244" y="259" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">static z=+0.12 m</text>' +
        '<line x1="384" y1="253" x2="384.0" y2="241.0" stroke="#f87171" stroke-width="1.8" marker-end="url(#arrR)"/>' +
        '<line x1="384" y1="253" x2="372.0" y2="253.0" stroke="#4ade80" stroke-width="1.8" marker-end="url(#arrG)"/>' +
        '<circle cx="384" cy="253" r="2.5" fill="#f4f4f6"/>' +
        '<path d="M 92,86 L 92,125 L 132,125" fill="none" stroke="#a78bfa" stroke-width="1.6" marker-end="url(#arrP)"/>' +
        '<path d="M 184,144 L 184,183 L 222,183" fill="none" stroke="#4ade80" stroke-width="1.6" marker-end="url(#arrG)"/>' +
        '<path d="M 272,202 L 272,216 L 128,216 L 128,226" fill="none" stroke="#fbbf24" stroke-width="1.5" marker-end="url(#arrA)"/>' +
        '<line x1="318" y1="202" x2="318" y2="226" stroke="#60a5fa" stroke-width="1.5" marker-end="url(#arrB)"/>' +
        '<text x="222" y="281" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Right-hand: +X fwd (red), +Y left (green), +Z up</text>' +
        '<rect x="446" y="48" width="250" height="222" rx="8" fill="#101016" stroke="#242430" stroke-width="1"/>' +
        '<text x="462" y="69" font-size="10.5" font-weight="600" fill="#fbbf24" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">SE(2) POINT TRANSFORM</text>' +
        '<line x1="478" y1="220" x2="670" y2="220" stroke="#f87171" stroke-width="1.4" marker-end="url(#arrR)"/>' +
        '<line x1="478" y1="220" x2="478" y2="94" stroke="#4ade80" stroke-width="1.4" marker-end="url(#arrG)"/>' +
        '<line x1="478" y1="220" x2="524.0" y2="197.0" stroke="#a78bfa" stroke-width="1.5" stroke-dasharray="3 2"/>' +
        '<line x1="524.0" y1="197.0" x2="616.0" y2="197.0" stroke="#4ade80" stroke-width="1.8" marker-end="url(#arrG)"/>' +
        '<line x1="616.0" y1="197.0" x2="616.0" y2="144.1" stroke="#fbbf24" stroke-width="1.8" marker-end="url(#arrA)"/>' +
        '<circle cx="524.0" cy="197.0" r="4" fill="#a78bfa"/>' +
        '<circle cx="616.0" cy="197.0" r="5" fill="#4ade80"/>' +
        '<circle cx="616.0" cy="144.1" r="5" fill="#f87171"/>' +
        '<text x="522.0" y="213.0" font-size="10.5" font-weight="400" fill="#a78bfa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">odom</text>' +
        '<text x="620.0" y="213.0" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">base</text>' +
        '<text x="606.0" y="136.10000000000002" font-size="10.5" font-weight="400" fill="#f87171" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">hit (3.00,1.65)</text>' +
        '<text x="576" y="244" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">lidar hit (1.0, 0) -&gt; map</text>' +
        '<text x="576" y="260" font-size="10.5" font-weight="400" fill="#64748b" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">R(pi/2)*[1.15,0]+t</text>' +
        '</svg>',
      legend: [{ label: "Chain", value: "map -> odom -> base_link -> lidar_link" }, { label: "Rule", value: "Single-parent tree, right-hand XYZ" }, { label: "Static URDF", value: "base_link -> lidar (+0.15 m)" }, { label: "Example Hit", value: "(1.0, 0) lidar -> (3.00, 1.65) map" }],
      caption: "TF2 composes static URDF mounts with dynamic odometry and localization transforms using strict single-parent chains."
    },
    rob_ch06_l05: {
      title: "ros2_control Cycle & Framed Serial Protocol",
      kind: "Architecture Blueprint",
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 300">' +
        '<defs>' +
        '<pattern id="bpgrid" width="30" height="30" patternUnits="userSpaceOnUse">' +
        '<path d="M 30 0 L 0 0 0 30" fill="none" stroke="#15151c" stroke-width="1"/>' +
        '</pattern>' +
        '<marker id="arrB" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#60a5fa"/>' +
        '</marker>' +
        '<marker id="arrG" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#4ade80"/>' +
        '</marker>' +
        '<marker id="arrA" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#fbbf24"/>' +
        '</marker>' +
        '<marker id="arrR" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#f87171"/>' +
        '</marker>' +
        '<marker id="arrP" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a78bfa"/>' +
        '</marker>' +
        '<marker id="arrM" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a1a1aa"/>' +
        '</marker>' +
        '</defs>' +
        '<rect width="720" height="300" fill="#09090d"/>' +
        '<rect width="720" height="300" fill="url(#bpgrid)"/>' +
        '<line x1="20" y1="30" x2="700" y2="30" stroke="#242430" stroke-width="1"/>' +
        '<text x="24" y="22" font-size="11.5" font-weight="600" fill="#f4f4f6" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">ROS2_CONTROL 50 HZ LOOP &amp; CRC-16 SERIAL BRIDGE</text>' +
        '<text x="696" y="22" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">CH 6.5</text>' +
        '<rect x="28" y="66" width="134" height="62" rx="7" fill="#101016" stroke="#a78bfa" stroke-width="1.6"/>' +
        '<text x="95.0" y="86" font-size="10.5" font-weight="600" fill="#a78bfa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">diff_drive</text>' +
        '<text x="95.0" y="101" font-size="10.5" font-weight="400" fill="#f4f4f6" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">controller</text>' +
        '<text x="95.0" y="116" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">update()</text>' +
        '<rect x="190" y="66" width="134" height="62" rx="7" fill="#101016" stroke="#60a5fa" stroke-width="1.6"/>' +
        '<text x="257.0" y="86" font-size="10.5" font-weight="600" fill="#60a5fa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Controller</text>' +
        '<text x="257.0" y="101" font-size="10.5" font-weight="400" fill="#f4f4f6" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Manager</text>' +
        '<text x="257.0" y="116" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">read / write</text>' +
        '<rect x="352" y="66" width="128" height="62" rx="7" fill="#101016" stroke="#4ade80" stroke-width="1.6"/>' +
        '<text x="416.0" y="86" font-size="10.5" font-weight="600" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Hardware</text>' +
        '<text x="416.0" y="101" font-size="10.5" font-weight="400" fill="#f4f4f6" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Interface</text>' +
        '<text x="416.0" y="116" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">USB-UART</text>' +
        '<rect x="516" y="66" width="174" height="62" rx="7" fill="#101016" stroke="#fbbf24" stroke-width="1.6"/>' +
        '<text x="603.0" y="86" font-size="10.5" font-weight="600" fill="#fbbf24" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">ESP32 Firmware</text>' +
        '<text x="603.0" y="101" font-size="10.5" font-weight="400" fill="#f4f4f6" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">PID + 350 ms</text>' +
        '<text x="603.0" y="116" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Watchdog + H-Br</text>' +
        '<line x1="162" y1="84" x2="188" y2="84" stroke="#4ade80" stroke-width="1.8" marker-end="url(#arrG)"/>' +
        '<line x1="188" y1="110" x2="162" y2="110" stroke="#60a5fa" stroke-width="1.8" marker-end="url(#arrB)"/>' +
        '<line x1="324" y1="84" x2="350" y2="84" stroke="#4ade80" stroke-width="1.8" marker-end="url(#arrG)"/>' +
        '<line x1="350" y1="110" x2="324" y2="110" stroke="#60a5fa" stroke-width="1.8" marker-end="url(#arrB)"/>' +
        '<line x1="480" y1="84" x2="514" y2="84" stroke="#4ade80" stroke-width="1.8" marker-end="url(#arrG)"/>' +
        '<line x1="514" y1="110" x2="480" y2="110" stroke="#60a5fa" stroke-width="1.8" marker-end="url(#arrB)"/>' +
        '<text x="497" y="56" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">115200 baud</text>' +
        '<text x="497" y="146" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">15.6% used</text>' +
        '<polyline points="484,97 488,97 488,91 493,91 493,97 498,97 498,91 504,91 504,97 510,97" fill="none" stroke="#fbbf24" stroke-width="1.3"/>' +
        '<circle cx="672" cy="146" r="6" fill="#09090d" stroke="#4ade80" stroke-width="1.5"/>' +
        '<circle cx="654" cy="146" r="6" fill="#09090d" stroke="#4ade80" stroke-width="1.5"/>' +
        '<line x1="24" y1="168" x2="696" y2="168" stroke="#242430" stroke-width="1"/>' +
        '<text x="30" y="190" font-size="10.5" font-weight="600" fill="#60a5fa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">10-BYTE BINARY COMMAND FRAME (50 Hz = 1,800 B/s round-trip)</text>' +
        '<rect x="30" y="204" width="62" height="42" rx="4" fill="#101016" stroke="#f87171" stroke-width="1.4"/>' +
        '<line x1="30" y1="252" x2="30" y2="258" stroke="#64748b" stroke-width="1"/>' +
        '<text x="61.0" y="223" font-size="10.5" font-weight="600" fill="#f87171" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">0xAA</text>' +
        '<text x="61.0" y="238" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">sync 0</text>' +
        '<rect x="96" y="204" width="62" height="42" rx="4" fill="#101016" stroke="#f87171" stroke-width="1.4"/>' +
        '<line x1="96" y1="252" x2="96" y2="258" stroke="#64748b" stroke-width="1"/>' +
        '<text x="127.0" y="223" font-size="10.5" font-weight="600" fill="#f87171" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">0x55</text>' +
        '<text x="127.0" y="238" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">sync 1</text>' +
        '<rect x="162" y="204" width="62" height="42" rx="4" fill="#101016" stroke="#a78bfa" stroke-width="1.4"/>' +
        '<line x1="162" y1="252" x2="162" y2="258" stroke="#64748b" stroke-width="1"/>' +
        '<text x="193.0" y="223" font-size="10.5" font-weight="600" fill="#a78bfa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">seq</text>' +
        '<text x="193.0" y="238" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">uint8</text>' +
        '<rect x="228" y="204" width="128" height="42" rx="4" fill="#101016" stroke="#4ade80" stroke-width="1.4"/>' +
        '<line x1="228" y1="252" x2="228" y2="258" stroke="#64748b" stroke-width="1"/>' +
        '<text x="292.0" y="223" font-size="10.5" font-weight="600" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">cmd_l_mmps</text>' +
        '<text x="292.0" y="238" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">int16</text>' +
        '<rect x="360" y="204" width="128" height="42" rx="4" fill="#101016" stroke="#4ade80" stroke-width="1.4"/>' +
        '<line x1="360" y1="252" x2="360" y2="258" stroke="#64748b" stroke-width="1"/>' +
        '<text x="424.0" y="223" font-size="10.5" font-weight="600" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">cmd_r_mmps</text>' +
        '<text x="424.0" y="238" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">int16</text>' +
        '<rect x="492" y="204" width="68" height="42" rx="4" fill="#101016" stroke="#fbbf24" stroke-width="1.4"/>' +
        '<line x1="492" y1="252" x2="492" y2="258" stroke="#64748b" stroke-width="1"/>' +
        '<text x="526.0" y="223" font-size="10.5" font-weight="600" fill="#fbbf24" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">flags</text>' +
        '<text x="526.0" y="238" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">uint8</text>' +
        '<rect x="564" y="204" width="126" height="42" rx="4" fill="#101016" stroke="#60a5fa" stroke-width="1.4"/>' +
        '<line x1="564" y1="252" x2="564" y2="258" stroke="#64748b" stroke-width="1"/>' +
        '<text x="627.0" y="223" font-size="10.5" font-weight="600" fill="#60a5fa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">CRC-16</text>' +
        '<text x="627.0" y="238" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">2 bytes</text>' +
        '<line x1="690" y1="252" x2="690" y2="258" stroke="#64748b" stroke-width="1"/>' +
        '<path d="M 627,246 L 627,270 L 490,270" fill="none" stroke="#f87171" stroke-width="1.5" marker-end="url(#arrR)"/>' +
        '<text x="258" y="274" font-size="10.5" font-weight="400" fill="#f87171" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">CRC mismatch -&gt; drop frame, bump bad_crc, watchdog safe</text>' +
        '</svg>',
      legend: [{ label: "Cycle", value: "read() -> update() -> write() @ 50 Hz" }, { label: "Wire Load", value: "1,800 B/s @ 115200 (15.6% used)" }, { label: "Frame Layout", value: "0xAA 0x55 | seq | L/R int16 | CRC-16" }, { label: "Failsafe", value: "Unplug USB -> 350 ms watchdog stop" }],
      caption: "Binary framing with sync bytes, sequence counters, and CRC-16 prevents motor-wire EMI from corrupting velocity commands."
    },
    rob_ch06_l06: {
      title: "Launch Orchestration, YAML & MCAP Replay",
      kind: "Architecture Blueprint",
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 300">' +
        '<defs>' +
        '<pattern id="bpgrid" width="30" height="30" patternUnits="userSpaceOnUse">' +
        '<path d="M 30 0 L 0 0 0 30" fill="none" stroke="#15151c" stroke-width="1"/>' +
        '</pattern>' +
        '<marker id="arrB" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#60a5fa"/>' +
        '</marker>' +
        '<marker id="arrG" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#4ade80"/>' +
        '</marker>' +
        '<marker id="arrA" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#fbbf24"/>' +
        '</marker>' +
        '<marker id="arrR" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#f87171"/>' +
        '</marker>' +
        '<marker id="arrP" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a78bfa"/>' +
        '</marker>' +
        '<marker id="arrM" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a1a1aa"/>' +
        '</marker>' +
        '</defs>' +
        '<rect width="720" height="300" fill="#09090d"/>' +
        '<rect width="720" height="300" fill="url(#bpgrid)"/>' +
        '<line x1="20" y1="30" x2="700" y2="30" stroke="#242430" stroke-width="1"/>' +
        '<text x="24" y="22" font-size="11.5" font-weight="600" fill="#f4f4f6" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">LAUNCH GRAPH, YAML PARAMS &amp; ROSBAG2 MCAP REPLAY</text>' +
        '<text x="696" y="22" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">CH 6.6</text>' +
        '<rect x="28" y="64" width="150" height="58" rx="7" fill="#101016" stroke="#60a5fa" stroke-width="1.6"/>' +
        '<text x="103" y="88" font-size="10.5" font-weight="600" fill="#60a5fa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">bringup.launch.py</text>' +
        '<text x="103" y="106" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">use_sim_time:=bool</text>' +
        '<rect x="28" y="150" width="150" height="84" rx="7" fill="#101016" stroke="#fbbf24" stroke-width="1.4"/>' +
        '<text x="103" y="170" font-size="10.5" font-weight="600" fill="#fbbf24" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">params.yaml</text>' +
        '<text x="42" y="190" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">wheel_r: 0.0325</text>' +
        '<text x="42" y="206" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">max_vel: 0.45</text>' +
        '<text x="42" y="222" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">wdog_ms: 350</text>' +
        '<line x1="103" y1="150" x2="103" y2="124" stroke="#fbbf24" stroke-width="1.5" marker-end="url(#arrA)"/>' +
        '<rect x="218" y="56" width="154" height="30" rx="6" fill="#101016" stroke="#4ade80" stroke-width="1.4"/>' +
        '<text x="295" y="75" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">/scan /odom /imu</text>' +
        '<path d="M 178,93 L 216,71" fill="none" stroke="#a1a1aa" stroke-width="1.3" marker-end="url(#arrM)"/>' +
        '<line x1="372" y1="71" x2="404" y2="112" stroke="#4ade80" stroke-width="1.3" marker-end="url(#arrB)"/>' +
        '<rect x="218" y="98" width="154" height="30" rx="6" fill="#101016" stroke="#a78bfa" stroke-width="1.4"/>' +
        '<text x="295" y="117" font-size="10.5" font-weight="400" fill="#a78bfa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">/tf /tf_static</text>' +
        '<path d="M 178,93 L 216,113" fill="none" stroke="#a1a1aa" stroke-width="1.3" marker-end="url(#arrM)"/>' +
        '<line x1="372" y1="113" x2="404" y2="112" stroke="#a78bfa" stroke-width="1.3" marker-end="url(#arrB)"/>' +
        '<rect x="218" y="140" width="154" height="30" rx="6" fill="#101016" stroke="#f87171" stroke-width="1.4"/>' +
        '<text x="295" y="159" font-size="10.5" font-weight="400" fill="#f87171" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">/diagnostics</text>' +
        '<path d="M 178,93 L 216,155" fill="none" stroke="#a1a1aa" stroke-width="1.3" marker-end="url(#arrM)"/>' +
        '<line x1="372" y1="155" x2="404" y2="112" stroke="#f87171" stroke-width="1.3" marker-end="url(#arrB)"/>' +
        '<rect x="218" y="182" width="35" height="20" rx="4" fill="#101016" stroke="#4ade80" stroke-width="1.2"/>' +
        '<text x="235.5" y="196" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">OK</text>' +
        '<rect x="257" y="182" width="35" height="20" rx="4" fill="#101016" stroke="#fbbf24" stroke-width="1.2"/>' +
        '<text x="274.5" y="196" font-size="10.5" font-weight="400" fill="#fbbf24" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">WARN</text>' +
        '<rect x="296" y="182" width="35" height="20" rx="4" fill="#101016" stroke="#f87171" stroke-width="1.2"/>' +
        '<text x="313.5" y="196" font-size="10.5" font-weight="400" fill="#f87171" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">ERR</text>' +
        '<rect x="335" y="182" width="35" height="20" rx="4" fill="#101016" stroke="#64748b" stroke-width="1.2"/>' +
        '<text x="352.5" y="196" font-size="10.5" font-weight="400" fill="#64748b" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">STL</text>' +
        '<path d="M 406,82 A 48,10 0 0 1 502,82 L 502,158 A 48,10 0 0 1 406,158 Z" fill="#131926" stroke="#60a5fa" stroke-width="1.6"/>' +
        '<ellipse cx="454" cy="82" rx="48" ry="10" fill="#1b263b" stroke="#60a5fa" stroke-width="1.6"/>' +
        '<text x="454" y="114" font-size="10.5" font-weight="600" fill="#f4f4f6" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">rosbag2</text>' +
        '<text x="454" y="130" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">MCAP zstd</text>' +
        '<text x="454" y="146" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">45-80 MB</text>' +
        '<rect x="528" y="54" width="166" height="196" rx="7" fill="#101016" stroke="#4ade80" stroke-width="1.4"/>' +
        '<text x="611" y="74" font-size="10.5" font-weight="600" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">REPLAY (--clock)</text>' +
        '<text x="538" y="92" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">/scan</text>' +
        '<line x1="538" y1="102" x2="682" y2="102" stroke="#222230" stroke-width="1"/>' +
        '<line x1="544" y1="97" x2="544" y2="107" stroke="#60a5fa" stroke-width="2"/>' +
        '<line x1="570" y1="97" x2="570" y2="107" stroke="#60a5fa" stroke-width="2"/>' +
        '<line x1="596" y1="97" x2="596" y2="107" stroke="#60a5fa" stroke-width="2"/>' +
        '<line x1="622" y1="97" x2="622" y2="107" stroke="#60a5fa" stroke-width="2"/>' +
        '<line x1="648" y1="97" x2="648" y2="107" stroke="#60a5fa" stroke-width="2"/>' +
        '<line x1="674" y1="97" x2="674" y2="107" stroke="#60a5fa" stroke-width="2"/>' +
        '<text x="538" y="120" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">/odom</text>' +
        '<line x1="538" y1="130" x2="682" y2="130" stroke="#222230" stroke-width="1"/>' +
        '<line x1="544" y1="125" x2="544" y2="135" stroke="#4ade80" stroke-width="2"/>' +
        '<line x1="558" y1="125" x2="558" y2="135" stroke="#4ade80" stroke-width="2"/>' +
        '<line x1="572" y1="125" x2="572" y2="135" stroke="#4ade80" stroke-width="2"/>' +
        '<line x1="586" y1="125" x2="586" y2="135" stroke="#4ade80" stroke-width="2"/>' +
        '<line x1="600" y1="125" x2="600" y2="135" stroke="#4ade80" stroke-width="2"/>' +
        '<line x1="614" y1="125" x2="614" y2="135" stroke="#4ade80" stroke-width="2"/>' +
        '<line x1="628" y1="125" x2="628" y2="135" stroke="#4ade80" stroke-width="2"/>' +
        '<line x1="642" y1="125" x2="642" y2="135" stroke="#4ade80" stroke-width="2"/>' +
        '<line x1="656" y1="125" x2="656" y2="135" stroke="#4ade80" stroke-width="2"/>' +
        '<line x1="670" y1="125" x2="670" y2="135" stroke="#4ade80" stroke-width="2"/>' +
        '<text x="538" y="148" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">/tf</text>' +
        '<line x1="538" y1="158" x2="682" y2="158" stroke="#222230" stroke-width="1"/>' +
        '<line x1="548" y1="153" x2="548" y2="163" stroke="#a78bfa" stroke-width="2"/>' +
        '<line x1="580" y1="153" x2="580" y2="163" stroke="#a78bfa" stroke-width="2"/>' +
        '<line x1="612" y1="153" x2="612" y2="163" stroke="#a78bfa" stroke-width="2"/>' +
        '<line x1="644" y1="153" x2="644" y2="163" stroke="#a78bfa" stroke-width="2"/>' +
        '<line x1="676" y1="153" x2="676" y2="163" stroke="#a78bfa" stroke-width="2"/>' +
        '<text x="538" y="176" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">/imu</text>' +
        '<line x1="538" y1="186" x2="682" y2="186" stroke="#222230" stroke-width="1"/>' +
        '<line x1="544" y1="181" x2="544" y2="191" stroke="#fbbf24" stroke-width="2"/>' +
        '<line x1="560" y1="181" x2="560" y2="191" stroke="#fbbf24" stroke-width="2"/>' +
        '<line x1="576" y1="181" x2="576" y2="191" stroke="#fbbf24" stroke-width="2"/>' +
        '<line x1="592" y1="181" x2="592" y2="191" stroke="#fbbf24" stroke-width="2"/>' +
        '<line x1="608" y1="181" x2="608" y2="191" stroke="#fbbf24" stroke-width="2"/>' +
        '<line x1="624" y1="181" x2="624" y2="191" stroke="#fbbf24" stroke-width="2"/>' +
        '<line x1="640" y1="181" x2="640" y2="191" stroke="#fbbf24" stroke-width="2"/>' +
        '<line x1="656" y1="181" x2="656" y2="191" stroke="#fbbf24" stroke-width="2"/>' +
        '<line x1="672" y1="181" x2="672" y2="191" stroke="#fbbf24" stroke-width="2"/>' +
        '<line x1="612" y1="84" x2="612" y2="206" stroke="#f87171" stroke-width="1.6"/>' +
        '<text x="611" y="224" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">rate=0.5x | sim_time</text>' +
        '<text x="611" y="240" font-size="10.5" font-weight="400" fill="#f87171" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">remap cmd_vel_replay</text>' +
        '<line x1="502" y1="122" x2="526" y2="122" stroke="#4ade80" stroke-width="1.8" marker-end="url(#arrG)"/>' +
        '<text x="360" y="276" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Skip raw camera (~30 MB/s) so 10-min bags stay compact</text>' +
        '</svg>',
      legend: [{ label: "Config", value: "YAML params validated at launch" }, { label: "Recording", value: "MCAP ~45-80 MB / 10 min" }, { label: "Replay Safety", value: "--clock + remap /cmd_vel_replay" }, { label: "Health", value: "/diagnostics OK/WARN/ERR/STALE" }],
      caption: "One launch file binds YAML parameters while MCAP rosbags record black-box sensor timelines for safe offline slow-motion replay."
    },
    rob_ch07_l01: {
      title: "Gazebo Physics Loop & URDF Inertia",
      kind: "Architecture Blueprint",
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 300">' +
        '<defs>' +
        '<pattern id="bpgrid" width="30" height="30" patternUnits="userSpaceOnUse">' +
        '<path d="M 30 0 L 0 0 0 30" fill="none" stroke="#15151c" stroke-width="1"/>' +
        '</pattern>' +
        '<marker id="arrB" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#60a5fa"/>' +
        '</marker>' +
        '<marker id="arrG" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#4ade80"/>' +
        '</marker>' +
        '<marker id="arrA" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#fbbf24"/>' +
        '</marker>' +
        '<marker id="arrR" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#f87171"/>' +
        '</marker>' +
        '<marker id="arrP" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a78bfa"/>' +
        '</marker>' +
        '<marker id="arrM" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a1a1aa"/>' +
        '</marker>' +
        '</defs>' +
        '<rect width="720" height="300" fill="#09090d"/>' +
        '<rect width="720" height="300" fill="url(#bpgrid)"/>' +
        '<line x1="20" y1="30" x2="700" y2="30" stroke="#242430" stroke-width="1"/>' +
        '<text x="24" y="22" font-size="11.5" font-weight="600" fill="#f4f4f6" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">GAZEBO PHYSICS STEP LOOP &amp; URDF INERTIA MODEL</text>' +
        '<text x="696" y="22" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">CH 7.1</text>' +
        '<circle cx="160" cy="152" r="62" fill="none" stroke="#242430" stroke-width="1.5" stroke-dasharray="4 4"/>' +
        '<path d="M 182,94 A 62,62 0 0 1 219,134" fill="none" stroke="#60a5fa" stroke-width="2" marker-end="url(#arrB)"/>' +
        '<path d="M 219,170 A 62,62 0 0 1 182,210" fill="none" stroke="#4ade80" stroke-width="2" marker-end="url(#arrG)"/>' +
        '<path d="M 138,210 A 62,62 0 0 1 101,170" fill="none" stroke="#a78bfa" stroke-width="2" marker-end="url(#arrP)"/>' +
        '<path d="M 101,134 A 62,62 0 0 1 138,94" fill="none" stroke="#fbbf24" stroke-width="2" marker-end="url(#arrA)"/>' +
        '<circle cx="160" cy="90" r="6" fill="#101016" stroke="#60a5fa" stroke-width="2"/>' +
        '<text x="160" y="76" font-size="10.5" font-weight="600" fill="#60a5fa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Forces / Torque</text>' +
        '<circle cx="222" cy="152" r="6" fill="#101016" stroke="#4ade80" stroke-width="2"/>' +
        '<text x="232" y="156" font-size="10.5" font-weight="600" fill="#4ade80" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Contacts</text>' +
        '<circle cx="160" cy="214" r="6" fill="#101016" stroke="#a78bfa" stroke-width="2"/>' +
        '<text x="160" y="234" font-size="10.5" font-weight="600" fill="#a78bfa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Sensors</text>' +
        '<circle cx="98" cy="152" r="6" fill="#101016" stroke="#fbbf24" stroke-width="2"/>' +
        '<text x="88" y="156" font-size="10.5" font-weight="600" fill="#fbbf24" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Step 1ms</text>' +
        '<text x="160" y="148" font-size="10.5" font-weight="600" fill="#f4f4f6" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">RTF &gt;= 0.85</text>' +
        '<text x="160" y="164" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">SDF World</text>' +
        '<line x1="292" y1="204" x2="462" y2="204" stroke="#a1a1aa" stroke-width="1.8"/>' +
        '<rect x="316" y="128" width="118" height="44" rx="6" fill="#131c2e" stroke="#60a5fa" stroke-width="1.6"/>' +
        '<rect x="310" y="122" width="130" height="56" rx="2" fill="none" stroke="#fbbf24" stroke-width="1.2" stroke-dasharray="4 3"/>' +
        '<text x="375" y="146" font-size="10.5" font-weight="400" fill="#f4f4f6" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">1.6 kg box</text>' +
        '<text x="375" y="162" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">izz=0.012</text>' +
        '<circle cx="404" cy="186" r="18" fill="#122b20" stroke="#4ade80" stroke-width="2.2"/>' +
        '<circle cx="332" cy="195" r="9" fill="#101016" stroke="#a78bfa" stroke-width="1.8"/>' +
        '<text x="404" y="224" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">mu = 0.9</text>' +
        '<text x="332" y="224" font-size="10.5" font-weight="400" fill="#a78bfa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">mu = 0.01</text>' +
        '<text x="375" y="108" font-size="10.5" font-weight="400" fill="#fbbf24" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">&lt;collision&gt; primitive</text>' +
        '<text x="375" y="250" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">wheel m=0.12 kg, r=32.5 mm</text>' +
        '<rect x="498" y="64" width="196" height="176" rx="8" fill="#101016" stroke="#60a5fa" stroke-width="1.5"/>' +
        '<text x="596" y="86" font-size="11" font-weight="600" fill="#60a5fa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">ros_gz_bridge</text>' +
        '<line x1="514" y1="98" x2="678" y2="98" stroke="#242430" stroke-width="1"/>' +
        '<circle cx="520" cy="114" r="3.5" fill="#4ade80"/>' +
        '<text x="532" y="118" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">/clock -&gt; ROS 2</text>' +
        '<circle cx="520" cy="140" r="3.5" fill="#f87171"/>' +
        '<text x="532" y="144" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">/cmd_vel &lt;- ROS 2</text>' +
        '<circle cx="520" cy="166" r="3.5" fill="#60a5fa"/>' +
        '<text x="532" y="170" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">/odom -&gt; ROS 2</text>' +
        '<circle cx="520" cy="192" r="3.5" fill="#a78bfa"/>' +
        '<text x="532" y="196" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">/scan -&gt; ROS 2</text>' +
        '<circle cx="520" cy="218" r="3.5" fill="#fbbf24"/>' +
        '<text x="532" y="222" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">/imu/data -&gt; ROS 2</text>' +
        '<line x1="464" y1="152" x2="496" y2="152" stroke="#60a5fa" stroke-width="1.8" marker-start="url(#arrB)" marker-end="url(#arrB)"/>' +
        '<text x="360" y="276" font-size="10.5" font-weight="400" fill="#f87171" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Tiny inertia (1e-9) explodes contacts; use real tensors</text>' +
        '</svg>',
      legend: [{ label: "Physics Step", value: "dt = 0.001 s, target RTF >= 0.85" }, { label: "Chassis", value: "1.6 kg box (izz = 0.012 kg-m^2)" }, { label: "Friction", value: "Drive mu=0.9, caster mu=0.01" }, { label: "Bridge", value: "ros_gz_bridge YAML topic map" }],
      caption: "Gazebo steps rigid-body contacts at 1 ms using primitive collision shapes and honest inertia tensors bridged straight to ROS 2."
    },
    rob_ch07_l02: {
      title: "Noise, Friction & Latency Sweep Matrix",
      kind: "Waveform Diagram",
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 300">' +
        '<defs>' +
        '<pattern id="bpgrid" width="30" height="30" patternUnits="userSpaceOnUse">' +
        '<path d="M 30 0 L 0 0 0 30" fill="none" stroke="#15151c" stroke-width="1"/>' +
        '</pattern>' +
        '<marker id="arrB" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#60a5fa"/>' +
        '</marker>' +
        '<marker id="arrG" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#4ade80"/>' +
        '</marker>' +
        '<marker id="arrA" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#fbbf24"/>' +
        '</marker>' +
        '<marker id="arrR" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#f87171"/>' +
        '</marker>' +
        '<marker id="arrP" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a78bfa"/>' +
        '</marker>' +
        '<marker id="arrM" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a1a1aa"/>' +
        '</marker>' +
        '</defs>' +
        '<rect width="720" height="300" fill="#09090d"/>' +
        '<rect width="720" height="300" fill="url(#bpgrid)"/>' +
        '<line x1="20" y1="30" x2="700" y2="30" stroke="#242430" stroke-width="1"/>' +
        '<text x="24" y="22" font-size="11.5" font-weight="600" fill="#f4f4f6" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">DOMAIN RANDOMIZATION: NOISE, FRICTION &amp; LATENCY SWEEP</text>' +
        '<text x="696" y="22" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">CH 7.2</text>' +
        '<line x1="72" y1="114" x2="682" y2="114" stroke="#222230" stroke-width="1"/>' +
        '<line x1="72" y1="50" x2="72" y2="158" stroke="#a1a1aa" stroke-width="1.2"/>' +
        '<polyline points="72.0,109.8 82.3,117.6 92.7,96.8 103.0,107.9 113.4,97.7 123.7,87.7 134.0,102.8 144.4,85.0 154.7,90.7 165.1,77.6 175.4,90.3 185.7,78.8 196.1,77.1 206.4,87.8 216.7,70.2 227.1,84.7 237.4,78.3 247.8,72.3 258.1,91.7 268.4,78.1 278.8,88.3 289.1,79.6 299.5,96.7 309.8,89.6 320.1,92.1 330.5,106.7 340.8,93.0 351.2,111.1 361.5,107.9 371.8,104.8 382.2,126.7 392.5,115.2 402.8,127.1 413.2,119.6 423.5,137.4 433.9,130.6 444.2,132.9 454.5,146.9 464.9,132.0 475.2,148.5 485.6,143.3 495.9,137.8 506.2,156.8 516.6,142.2 526.9,150.6 537.3,139.3 547.6,153.1 557.9,142.1 568.3,140.1 578.6,149.7 588.9,130.4 599.3,142.5 609.6,133.0 620.0,123.2 630.3,138.2 640.6,119.7 651.0,124.5 661.3,110.0 671.7,120.9 682.0,107.3" fill="none" stroke="#fbbf24" stroke-width="1.4" opacity="0.9"/>' +
        '<polyline points="72.0,114.0 82.3,114.0 92.7,114.0 103.0,114.0 113.4,114.0 123.7,114.0 134.0,114.0 144.4,113.4 154.7,108.7 165.1,104.0 175.4,99.4 185.7,95.0 196.1,90.9 206.4,87.0 216.7,83.4 227.1,80.2 237.4,77.3 247.8,74.9 258.1,73.0 268.4,71.5 278.8,70.5 289.1,70.0 299.5,70.1 309.8,70.6 320.1,71.7 330.5,73.2 340.8,75.3 351.2,77.8 361.5,80.7 371.8,83.9 382.2,87.6 392.5,91.5 402.8,95.7 413.2,100.2 423.5,104.7 433.9,109.4 444.2,114.2 454.5,118.9 464.9,123.6 475.2,128.2 485.6,132.6 495.9,136.8 506.2,140.7 516.6,144.3 526.9,147.6 537.3,150.4 547.6,152.9 557.9,154.9 568.3,156.4 578.6,157.4 588.9,157.9 599.3,157.9 609.6,157.4 620.0,156.4 630.3,154.9 640.6,152.9 651.0,150.5 661.3,147.6 671.7,144.4 682.0,140.8" fill="none" stroke="#f87171" stroke-width="2" stroke-dasharray="5 3"/>' +
        '<polyline points="72.0,114.0 82.3,110.3 92.7,106.7 103.0,103.2 113.4,99.8 123.7,96.5 134.0,93.5 144.4,90.7 154.7,88.1 165.1,85.9 175.4,84.0 185.7,82.5 196.1,81.3 206.4,80.5 216.7,80.1 227.1,80.0 237.4,80.4 247.8,81.2 258.1,82.3 268.4,83.9 278.8,85.7 289.1,87.9 299.5,90.4 309.8,93.2 320.1,96.2 330.5,99.5 340.8,102.9 351.2,106.4 361.5,110.0 371.8,113.7 382.2,117.3 392.5,121.0 402.8,124.5 413.2,127.9 423.5,131.2 433.9,134.3 444.2,137.1 454.5,139.6 464.9,141.9 475.2,143.8 485.6,145.4 495.9,146.6 506.2,147.5 516.6,147.9 526.9,148.0 537.3,147.6 547.6,146.9 557.9,145.8 568.3,144.3 578.6,142.4 588.9,140.3 599.3,137.8 609.6,135.0 620.0,132.0 630.3,128.8 640.6,125.4 651.0,121.9 661.3,118.3 671.7,114.7 682.0,111.0" fill="none" stroke="#4ade80" stroke-width="2.2"/>' +
        '<line x1="142" y1="64" x2="212" y2="64" stroke="#f87171" stroke-width="1.4" marker-start="url(#arrR)" marker-end="url(#arrR)"/>' +
        '<text x="177" y="57" font-size="10.5" font-weight="400" fill="#f87171" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">180 ms lag</text>' +
        '<text x="64" y="62" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">true</text>' +
        '<text x="64" y="82" font-size="10.5" font-weight="400" fill="#fbbf24" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">noisy</text>' +
        '<text x="64" y="102" font-size="10.5" font-weight="400" fill="#f87171" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">delay</text>' +
        '<line x1="24" y1="170" x2="696" y2="170" stroke="#242430" stroke-width="1"/>' +
        '<text x="30" y="189" font-size="10.5" font-weight="600" fill="#60a5fa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">4-SCENARIO SEEDED MATRIX  |  MIN CLEARANCE (target &gt;= 0.15 m)</text>' +
        '<line x1="363.5" y1="196" x2="363.5" y2="269" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="4 3"/>' +
        '<text x="363.5" y="282" font-size="10.5" font-weight="400" fill="#fbbf24" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">0.15 m gate</text>' +
        '<text x="202" y="211" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">1. nominal (0 ms)</text>' +
        '<line x1="212" y1="207" x2="616" y2="207" stroke="#191923" stroke-width="10"/>' +
        '<line x1="212" y1="207" x2="565.5" y2="207" stroke="#4ade80" stroke-width="10"/>' +
        '<text x="573.5" y="211" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">0.35 m</text>' +
        '<text x="202" y="229" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">2. noisy_tile (mu=0.45)</text>' +
        '<line x1="212" y1="225" x2="616" y2="225" stroke="#191923" stroke-width="10"/>' +
        '<line x1="212" y1="225" x2="494.8" y2="225" stroke="#60a5fa" stroke-width="10"/>' +
        '<text x="502.8" y="229" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">0.28 m</text>' +
        '<text x="202" y="247" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">3. heavy_load (3.0 kg)</text>' +
        '<line x1="212" y1="243" x2="616" y2="243" stroke="#191923" stroke-width="10"/>' +
        '<line x1="212" y1="243" x2="434.2" y2="243" stroke="#a78bfa" stroke-width="10"/>' +
        '<text x="442.19999999999993" y="247" font-size="10.5" font-weight="400" fill="#a78bfa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">0.22 m</text>' +
        '<text x="202" y="265" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">4. laggy_wifi (180 ms)</text>' +
        '<line x1="212" y1="261" x2="616" y2="261" stroke="#191923" stroke-width="10"/>' +
        '<line x1="212" y1="261" x2="242.3" y2="261" stroke="#f87171" stroke-width="10"/>' +
        '<text x="250.3" y="265" font-size="10.5" font-weight="400" fill="#f87171" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">0.03 m</text>' +
        '</svg>',
      legend: [{ label: "Noise Profile", value: "LiDAR std 0.02 m, gyro 0.004 rad/s" }, { label: "Friction / Mass", value: "mu 0.35-1.1, mass 1.8-3.2 kg" }, { label: "Latency Fail", value: "180 ms drops clearance to 0.03 m" }, { label: "Reproducibility", value: "Fixed seeds (42, 43, 44)" }],
      caption: "Injecting Gaussian noise, bias drift, and transport delay exposes oscillation and clearance collapse before touching real hardware."
    },
    rob_ch07_l03: {
      title: "Headless SIL Fault-Injection Harness",
      kind: "Control Loop",
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 300">' +
        '<defs>' +
        '<pattern id="bpgrid" width="30" height="30" patternUnits="userSpaceOnUse">' +
        '<path d="M 30 0 L 0 0 0 30" fill="none" stroke="#15151c" stroke-width="1"/>' +
        '</pattern>' +
        '<marker id="arrB" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#60a5fa"/>' +
        '</marker>' +
        '<marker id="arrG" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#4ade80"/>' +
        '</marker>' +
        '<marker id="arrA" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#fbbf24"/>' +
        '</marker>' +
        '<marker id="arrR" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#f87171"/>' +
        '</marker>' +
        '<marker id="arrP" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a78bfa"/>' +
        '</marker>' +
        '<marker id="arrM" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a1a1aa"/>' +
        '</marker>' +
        '</defs>' +
        '<rect width="720" height="300" fill="#09090d"/>' +
        '<rect width="720" height="300" fill="url(#bpgrid)"/>' +
        '<line x1="20" y1="30" x2="700" y2="30" stroke="#242430" stroke-width="1"/>' +
        '<text x="24" y="22" font-size="11.5" font-weight="600" fill="#f4f4f6" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">HEADLESS SIL HARNESS, RING BUFFER &amp; FAULT INJECTOR</text>' +
        '<text x="696" y="22" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">CH 7.3</text>' +
        '<text x="24" y="104" font-size="10.5" font-weight="400" fill="#f4f4f6" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Target</text>' +
        '<line x1="68" y1="100" x2="96" y2="100" stroke="#60a5fa" stroke-width="1.8" marker-end="url(#arrB)"/>' +
        '<rect x="98" y="68" width="154" height="64" rx="7" fill="#131c2e" stroke="#60a5fa" stroke-width="1.6"/>' +
        '<text x="175" y="92" font-size="11" font-weight="600" fill="#60a5fa" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif">Control + Safety</text>' +
        '<text x="175" y="108" font-size="10.5" font-weight="400" fill="#f4f4f6" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Real Node Code</text>' +
        '<text x="175" y="122" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">dt = 0.05 s (20 Hz)</text>' +
        '<line x1="252" y1="100" x2="282" y2="100" stroke="#fbbf24" stroke-width="1.8" marker-end="url(#arrA)"/>' +
        '<text x="353" y="62" font-size="10.5" font-weight="400" fill="#fbbf24" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Ring Buffer (6 ticks = 300 ms)</text>' +
        '<rect x="284" y="78" width="21" height="44" rx="3" fill="#241d10" stroke="#fbbf24" stroke-width="1.2"/>' +
        '<text x="294.5" y="104" font-size="10.5" font-weight="400" fill="#fbbf24" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">0</text>' +
        '<rect x="307" y="78" width="21" height="44" rx="3" fill="#101016" stroke="#fbbf24" stroke-width="1.2"/>' +
        '<text x="317.5" y="104" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">1</text>' +
        '<rect x="330" y="78" width="21" height="44" rx="3" fill="#101016" stroke="#fbbf24" stroke-width="1.2"/>' +
        '<text x="340.5" y="104" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">2</text>' +
        '<rect x="353" y="78" width="21" height="44" rx="3" fill="#101016" stroke="#fbbf24" stroke-width="1.2"/>' +
        '<text x="363.5" y="104" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">3</text>' +
        '<rect x="376" y="78" width="21" height="44" rx="3" fill="#101016" stroke="#fbbf24" stroke-width="1.2"/>' +
        '<text x="386.5" y="104" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">4</text>' +
        '<rect x="399" y="78" width="21" height="44" rx="3" fill="#241d10" stroke="#fbbf24" stroke-width="1.2"/>' +
        '<text x="409.5" y="104" font-size="10.5" font-weight="400" fill="#fbbf24" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">5</text>' +
        '<path d="M 410,124 C 410,140 294,140 294,124" fill="none" stroke="#fbbf24" stroke-width="1.2" stroke-dasharray="3 2" marker-end="url(#arrA)"/>' +
        '<line x1="422" y1="100" x2="454" y2="100" stroke="#fbbf24" stroke-width="1.8" marker-end="url(#arrA)"/>' +
        '<polyline points="470,118 486,118 492,102 504,102" fill="none" stroke="#4ade80" stroke-width="1.1" opacity="0.5"/>' +
        '<rect x="456" y="68" width="144" height="64" rx="7" fill="#101f19" stroke="#4ade80" stroke-width="1.6"/>' +
        '<text x="528" y="92" font-size="11" font-weight="600" fill="#4ade80" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif">Virtual Plant</text>' +
        '<text x="528" y="108" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">kinematics +</text>' +
        '<text x="528" y="122" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">wall distance</text>' +
        '<path d="M 600,100 L 632,100 L 632,188 L 434,188" fill="none" stroke="#4ade80" stroke-width="1.8" marker-end="url(#arrG)"/>' +
        '<rect x="268" y="160" width="164" height="56" rx="7" fill="#211215" stroke="#f87171" stroke-width="1.6"/>' +
        '<text x="350" y="180" font-size="10.5" font-weight="600" fill="#f87171" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">FAULT INJECTOR</text>' +
        '<line x1="294" y1="199" x2="328" y2="199" stroke="#f87171" stroke-width="1.8"/>' +
        '<line x1="328" y1="199" x2="362" y2="188" stroke="#f87171" stroke-width="1.8"/>' +
        '<circle cx="328" cy="199" r="3" fill="#f87171"/>' +
        '<circle cx="366" cy="199" r="3" fill="#f87171"/>' +
        '<line x1="366" y1="199" x2="404" y2="199" stroke="#f87171" stroke-width="1.8"/>' +
        '<text x="350" y="211" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">drop 10t | NaN | spike</text>' +
        '<path d="M 268,188 L 175,188 L 175,134" fill="none" stroke="#f87171" stroke-width="1.8" marker-end="url(#arrR)"/>' +
        '<rect x="28" y="232" width="664" height="46" rx="7" fill="#101016" stroke="#a78bfa" stroke-width="1.4"/>' +
        '<text x="46" y="252" font-size="10.5" font-weight="600" fill="#a78bfa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">ASSERTION GATE &amp; BASELINE COMPARATOR</text>' +
        '<text x="46" y="268" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">SAFE_STOP &lt;= 0.30 s   |   stop_time &lt;= base+0.05 s   |   200 trials in &lt; 3 s</text>' +
        '<rect x="598" y="242" width="76" height="26" rx="5" fill="#102418" stroke="#4ade80" stroke-width="1.4"/>' +
        '<text x="636" y="259" font-size="10.5" font-weight="700" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">PASS</text>' +
        '<line x1="528" y1="132" x2="528" y2="230" stroke="#a78bfa" stroke-width="1.4" stroke-dasharray="3 3" marker-end="url(#arrP)"/>' +
        '</svg>',
      legend: [{ label: "Step Rate", value: "dt = 0.05 s (200 trials < 3 s)" }, { label: "Latency Buffer", value: "6-tick ring buffer = 300 ms" }, { label: "Faults", value: "Dropout 0.50 s, NaN/inf, spikes" }, { label: "Assertion", value: "SAFE_STOP by tick 6 (<=0.30 s)" }],
      caption: "Software-in-the-loop pairs real control code with a deterministic plant, ring-buffer delay, and fault injector for fast CI assertions."
    },
    rob_ch07_l04: {
      title: "HIL Bench Fixture & Sim-to-Real Delta",
      kind: "Circuit Schematic",
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 300">' +
        '<defs>' +
        '<pattern id="bpgrid" width="30" height="30" patternUnits="userSpaceOnUse">' +
        '<path d="M 30 0 L 0 0 0 30" fill="none" stroke="#15151c" stroke-width="1"/>' +
        '</pattern>' +
        '<marker id="arrB" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#60a5fa"/>' +
        '</marker>' +
        '<marker id="arrG" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#4ade80"/>' +
        '</marker>' +
        '<marker id="arrA" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#fbbf24"/>' +
        '</marker>' +
        '<marker id="arrR" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#f87171"/>' +
        '</marker>' +
        '<marker id="arrP" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a78bfa"/>' +
        '</marker>' +
        '<marker id="arrM" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a1a1aa"/>' +
        '</marker>' +
        '</defs>' +
        '<rect width="720" height="300" fill="#09090d"/>' +
        '<rect width="720" height="300" fill="url(#bpgrid)"/>' +
        '<line x1="20" y1="30" x2="700" y2="30" stroke="#242430" stroke-width="1"/>' +
        '<text x="24" y="22" font-size="11.5" font-weight="600" fill="#f4f4f6" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">HARDWARE-IN-THE-LOOP (HIL) RIG &amp; SIM-TO-REAL GAP</text>' +
        '<text x="696" y="22" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">CH 7.4</text>' +
        '<rect x="26" y="54" width="142" height="58" rx="6" fill="#101016" stroke="#fbbf24" stroke-width="1.5"/>' +
        '<text x="97" y="74" font-size="10.5" font-weight="600" fill="#fbbf24" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif">Bench Supply</text>' +
        '<text x="97" y="90" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">12 V | 2.0 A limit</text>' +
        '<text x="97" y="104" font-size="10.5" font-weight="400" fill="#f87171" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">+ E-Stop Cut</text>' +
        '<rect x="26" y="150" width="142" height="62" rx="6" fill="#101016" stroke="#60a5fa" stroke-width="1.5"/>' +
        '<text x="97" y="174" font-size="10.5" font-weight="600" fill="#60a5fa" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif">Host pytest HIL</text>' +
        '<text x="97" y="190" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">CRC faults +</text>' +
        '<text x="97" y="204" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">400 ms silence</text>' +
        '<rect x="206" y="102" width="136" height="108" rx="7" fill="#131c2e" stroke="#4ade80" stroke-width="1.8"/>' +
        '<text x="274" y="124" font-size="10.5" font-weight="600" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">REAL ESP32 PCB</text>' +
        '<rect x="220" y="136" width="108" height="26" rx="4" fill="#101016" stroke="#60a5fa" stroke-width="1.2"/>' +
        '<text x="274" y="153" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">H-Bridge &lt;55 C</text>' +
        '<rect x="220" y="170" width="108" height="26" rx="4" fill="#101016" stroke="#a78bfa" stroke-width="1.2"/>' +
        '<text x="274" y="187" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Elevated Load</text>' +
        '<path d="M 168,83 L 274,83 L 274,100" fill="none" stroke="#f87171" stroke-width="1.8" marker-end="url(#arrR)"/>' +
        '<text x="220" y="76" font-size="10.5" font-weight="400" fill="#f87171" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">VM</text>' +
        '<line x1="168" y1="181" x2="204" y2="181" stroke="#60a5fa" stroke-width="1.8" marker-start="url(#arrB)" marker-end="url(#arrB)"/>' +
        '<text x="186" y="173" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">USB</text>' +
        '<circle cx="378" cy="144" r="18" fill="#122b20" stroke="#4ade80" stroke-width="2"/>' +
        '<path d="M 392,130 A 22,22 0 0 1 398,158" fill="none" stroke="#4ade80" stroke-width="1.4" marker-end="url(#arrG)"/>' +
        '<polygon points="354,196 402,196 394,168 362,168" fill="#231c12" stroke="#fbbf24" stroke-width="1.3"/>' +
        '<text x="380" y="216" font-size="10.5" font-weight="400" fill="#fbbf24" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Stand</text>' +
        '<line x1="342" y1="144" x2="358" y2="144" stroke="#4ade80" stroke-width="1.8" marker-end="url(#arrG)"/>' +
        '<path d="M 378,126 L 378,94 L 296,94 L 296,100" fill="none" stroke="#a78bfa" stroke-width="1.4" stroke-dasharray="3 2" marker-end="url(#arrP)"/>' +
        '<text x="340" y="88" font-size="10.5" font-weight="400" fill="#a78bfa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Enc FB</text>' +
        '<rect x="434" y="48" width="264" height="214" rx="8" fill="#101016" stroke="#242430" stroke-width="1"/>' +
        '<text x="450" y="70" font-size="10.5" font-weight="600" fill="#fbbf24" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">SIM-TO-REAL GAP (0 -&gt; 0.4 m/s)</text>' +
        '<text x="450" y="96" font-size="10.5" font-weight="400" fill="#f4f4f6" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">Rise time</text>' +
        '<text x="682" y="96" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">0.24 / 0.34 s</text>' +
        '<line x1="450" y1="105" x2="540.0" y2="105" stroke="#60a5fa" stroke-width="5"/>' +
        '<line x1="450" y1="112" x2="577.5" y2="112" stroke="#f87171" stroke-width="5"/>' +
        '<text x="450" y="134" font-size="10.5" font-weight="400" fill="#f4f4f6" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">Overshoot</text>' +
        '<text x="682" y="134" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">5.0 / 11.5 %</text>' +
        '<line x1="450" y1="143" x2="500.0" y2="143" stroke="#60a5fa" stroke-width="5"/>' +
        '<line x1="450" y1="150" x2="565.0" y2="150" stroke="#f87171" stroke-width="5"/>' +
        '<text x="450" y="172" font-size="10.5" font-weight="400" fill="#f4f4f6" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">Deadzone</text>' +
        '<text x="682" y="172" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">0 / 16 % PWM</text>' +
        '<line x1="450" y1="181" x2="454.0" y2="181" stroke="#60a5fa" stroke-width="5"/>' +
        '<line x1="450" y1="188" x2="570.0" y2="188" stroke="#f87171" stroke-width="5"/>' +
        '<text x="450" y="210" font-size="10.5" font-weight="400" fill="#f4f4f6" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">Latency</text>' +
        '<text x="682" y="210" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">0 / 42 ms</text>' +
        '<line x1="450" y1="219" x2="454.0" y2="219" stroke="#60a5fa" stroke-width="5"/>' +
        '<line x1="450" y1="226" x2="576.0" y2="226" stroke="#f87171" stroke-width="5"/>' +
        '<text x="450" y="252" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Blue = SIL  |  Red = Real HIL bench</text>' +
        '<text x="218" y="266" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Feed real deadzone &amp; latency back to sim YAML</text>' +
        '</svg>',
      legend: [{ label: "Power Limit", value: "12 V, 2.0 A supply + E-stop" }, { label: "Rise / Overshoot", value: "SIL 0.24 s vs HIL 0.34 s (11.5%)" }, { label: "Deadzone", value: "16% PWM gearbox stiction" }, { label: "Loop Latency", value: "42 ms real USB-UART round-trip" }],
      caption: "An elevated current-limited HIL rig exercises real ESP32 firmware and exposes hardware stiction and latency missing from SIL."
    },
    rob_ch07_l05: {
      title: "CI Testing Pyramid & Regression Drift",
      kind: "Architecture Blueprint",
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 300">' +
        '<defs>' +
        '<pattern id="bpgrid" width="30" height="30" patternUnits="userSpaceOnUse">' +
        '<path d="M 30 0 L 0 0 0 30" fill="none" stroke="#15151c" stroke-width="1"/>' +
        '</pattern>' +
        '<marker id="arrB" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#60a5fa"/>' +
        '</marker>' +
        '<marker id="arrG" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#4ade80"/>' +
        '</marker>' +
        '<marker id="arrA" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#fbbf24"/>' +
        '</marker>' +
        '<marker id="arrR" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#f87171"/>' +
        '</marker>' +
        '<marker id="arrP" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a78bfa"/>' +
        '</marker>' +
        '<marker id="arrM" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a1a1aa"/>' +
        '</marker>' +
        '</defs>' +
        '<rect width="720" height="300" fill="#09090d"/>' +
        '<rect width="720" height="300" fill="url(#bpgrid)"/>' +
        '<line x1="20" y1="30" x2="700" y2="30" stroke="#242430" stroke-width="1"/>' +
        '<text x="24" y="22" font-size="11.5" font-weight="600" fill="#f4f4f6" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">ROBOTICS CI TESTING PYRAMID &amp; REGRESSION DRIFT</text>' +
        '<text x="696" y="22" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">CH 7.5</text>' +
        '<polygon points="118,54 202,54 226,102 94,102" fill="#101016" stroke="#a78bfa" stroke-width="1.6"/>' +
        '<polygon points="94,106 226,106 250,154 70,154" fill="#101016" stroke="#fbbf24" stroke-width="1.6"/>' +
        '<polygon points="70,158 250,158 274,206 46,206" fill="#101016" stroke="#4ade80" stroke-width="1.6"/>' +
        '<polygon points="46,210 274,210 298,258 22,258" fill="#101016" stroke="#60a5fa" stroke-width="1.6"/>' +
        '<text x="160" y="82" font-size="10.5" font-weight="600" fill="#a78bfa" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif">Gazebo</text>' +
        '<text x="160" y="96" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">2-5 min</text>' +
        '<text x="160" y="128" font-size="10.5" font-weight="600" fill="#fbbf24" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif">SIL Faults</text>' +
        '<text x="160" y="143" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">10 s (scorecard)</text>' +
        '<text x="160" y="179" font-size="10.5" font-weight="600" fill="#4ade80" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif">Unit C++ / Pytest</text>' +
        '<text x="160" y="195" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">15 s (-Werror)</text>' +
        '<text x="160" y="231" font-size="10.5" font-weight="600" fill="#60a5fa" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif">Static + check_urdf</text>' +
        '<text x="160" y="247" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">10 s lint / YAML</text>' +
        '<text x="160" y="278" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Fast PR Gate &lt; 2 min | Nightly 3D</text>' +
        '<rect x="326" y="48" width="370" height="226" rx="8" fill="#101016" stroke="#242430" stroke-width="1"/>' +
        '<text x="344" y="70" font-size="10.5" font-weight="600" fill="#60a5fa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">PR REGRESSION DRIFT  |  scorecard.json</text>' +
        '<line x1="368" y1="224" x2="668" y2="224" stroke="#a1a1aa" stroke-width="1.2"/>' +
        '<line x1="368" y1="224" x2="368" y2="96" stroke="#a1a1aa" stroke-width="1.2"/>' +
        '<line x1="368" y1="172" x2="668" y2="172" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="5 4"/>' +
        '<text x="374" y="186" font-size="10.5" font-weight="400" fill="#fbbf24" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">min gate 0.15 m</text>' +
        '<polyline points="382.0,113.8 420.0,117.2 458.0,120.7 496.0,124.1 534.0,120.7 572.0,134.4 610.0,148.2 648.0,193.0" fill="none" stroke="#4ade80" stroke-width="2"/>' +
        '<circle cx="382.0" cy="113.8" r="4.5" fill="#4ade80" stroke="#09090d" stroke-width="1"/>' +
        '<text x="382" y="240" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">#41</text>' +
        '<circle cx="420.0" cy="117.2" r="4.5" fill="#4ade80" stroke="#09090d" stroke-width="1"/>' +
        '<text x="420" y="240" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">#42</text>' +
        '<circle cx="458.0" cy="120.7" r="4.5" fill="#4ade80" stroke="#09090d" stroke-width="1"/>' +
        '<text x="458" y="240" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">#43</text>' +
        '<circle cx="496.0" cy="124.1" r="4.5" fill="#4ade80" stroke="#09090d" stroke-width="1"/>' +
        '<text x="496" y="240" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">#44</text>' +
        '<circle cx="534.0" cy="120.7" r="4.5" fill="#4ade80" stroke="#09090d" stroke-width="1"/>' +
        '<text x="534" y="240" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">#45</text>' +
        '<circle cx="572.0" cy="134.4" r="4.5" fill="#4ade80" stroke="#09090d" stroke-width="1"/>' +
        '<text x="572" y="240" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">#46</text>' +
        '<circle cx="610.0" cy="148.2" r="4.5" fill="#4ade80" stroke="#09090d" stroke-width="1"/>' +
        '<text x="610" y="240" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">#47</text>' +
        '<circle cx="648.0" cy="193.0" r="4.5" fill="#f87171" stroke="#09090d" stroke-width="1"/>' +
        '<text x="648" y="240" font-size="10.5" font-weight="400" fill="#f87171" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">#48</text>' +
        '<line x1="616" y1="175.0" x2="643" y2="189.0" stroke="#f87171" stroke-width="1.3" marker-end="url(#arrR)"/>' +
        '<text x="612" y="175.0" font-size="10.5" font-weight="700" fill="#f87171" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">FAIL</text>' +
        '<text x="344" y="260" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">collisions==0 | stop&lt;=0.40s | ovsh&lt;=10%</text>' +
        '</svg>',
      legend: [{ label: "PR Gate", value: "Static + Unit + SIL (<2 min)" }, { label: "Nightly", value: "Headless Gazebo smoke (2-5 min)" }, { label: "Artifact", value: "scorecard.json delta vs baseline" }, { label: "Caught Drop", value: "PR #48 clearance 0.09 m (<0.15 m)" }],
      caption: "Layering fast deterministic unit and SIL checks below nightly Gazebo smoke runs blocks subtle footprint or gain regressions before merge."
    },
    rob_ch08_l01: {
      title: "2D LiDAR Polar Scan, IMU Bias & Skew",
      kind: "Sensor Geometry",
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 300">' +
        '<defs>' +
        '<pattern id="bpgrid" width="30" height="30" patternUnits="userSpaceOnUse">' +
        '<path d="M 30 0 L 0 0 0 30" fill="none" stroke="#15151c" stroke-width="1"/>' +
        '</pattern>' +
        '<marker id="arrB" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#60a5fa"/>' +
        '</marker>' +
        '<marker id="arrG" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#4ade80"/>' +
        '</marker>' +
        '<marker id="arrA" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#fbbf24"/>' +
        '</marker>' +
        '<marker id="arrR" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#f87171"/>' +
        '</marker>' +
        '<marker id="arrP" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a78bfa"/>' +
        '</marker>' +
        '<marker id="arrM" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a1a1aa"/>' +
        '</marker>' +
        '</defs>' +
        '<rect width="720" height="300" fill="#09090d"/>' +
        '<rect width="720" height="300" fill="url(#bpgrid)"/>' +
        '<line x1="20" y1="30" x2="700" y2="30" stroke="#242430" stroke-width="1"/>' +
        '<text x="24" y="22" font-size="11.5" font-weight="600" fill="#f4f4f6" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">2D LIDAR POLAR SCAN, IMU AXES &amp; TIMESTAMP SKEW</text>' +
        '<text x="696" y="22" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">CH 8.1</text>' +
        '<circle cx="160" cy="154" r="36" fill="none" stroke="#1b1b26" stroke-width="1"/>' +
        '<circle cx="160" cy="154" r="72" fill="none" stroke="#1b1b26" stroke-width="1"/>' +
        '<circle cx="160" cy="154" r="102" fill="none" stroke="#1b1b26" stroke-width="1"/>' +
        '<line x1="48" y1="68" x2="272" y2="68" stroke="#f4f4f6" stroke-width="2.2"/>' +
        '<line x1="48" y1="68" x2="48" y2="236" stroke="#f4f4f6" stroke-width="2.2"/>' +
        '<line x1="48" y1="236" x2="272" y2="236" stroke="#f4f4f6" stroke-width="2.2"/>' +
        '<line x1="272" y1="68" x2="272" y2="122" stroke="#f4f4f6" stroke-width="2.2"/>' +
        '<line x1="272" y1="122" x2="272" y2="188" stroke="#60a5fa" stroke-width="2" stroke-dasharray="4 3"/>' +
        '<line x1="272" y1="188" x2="272" y2="236" stroke="#f4f4f6" stroke-width="2.2"/>' +
        '<path d="M 160,154 L 86,214 A 96,96 0 0 1 68,178 Z" fill="#a78bfa28" stroke="#a78bfa" stroke-width="1"/>' +
        '<line x1="160" y1="154" x2="82" y2="68" stroke="#4ade80" stroke-width="0.9" opacity="0.75"/>' +
        '<circle cx="82" cy="68" r="3" fill="#4ade80"/>' +
        '<line x1="160" y1="154" x2="126" y2="68" stroke="#4ade80" stroke-width="0.9" opacity="0.75"/>' +
        '<circle cx="126" cy="68" r="3" fill="#4ade80"/>' +
        '<line x1="160" y1="154" x2="168" y2="68" stroke="#4ade80" stroke-width="0.9" opacity="0.75"/>' +
        '<circle cx="168" cy="68" r="3" fill="#4ade80"/>' +
        '<line x1="160" y1="154" x2="218" y2="68" stroke="#4ade80" stroke-width="0.9" opacity="0.75"/>' +
        '<circle cx="218" cy="68" r="3" fill="#4ade80"/>' +
        '<line x1="160" y1="154" x2="264" y2="68" stroke="#4ade80" stroke-width="0.9" opacity="0.75"/>' +
        '<circle cx="264" cy="68" r="3" fill="#4ade80"/>' +
        '<line x1="160" y1="154" x2="272" y2="96" stroke="#4ade80" stroke-width="0.9" opacity="0.75"/>' +
        '<circle cx="272" cy="96" r="3" fill="#4ade80"/>' +
        '<line x1="160" y1="154" x2="294" y2="146" stroke="#f87171" stroke-width="0.9" opacity="0.75"/>' +
        '<circle cx="294" cy="146" r="3" fill="#f87171"/>' +
        '<line x1="160" y1="154" x2="294" y2="168" stroke="#f87171" stroke-width="0.9" opacity="0.75"/>' +
        '<circle cx="294" cy="168" r="3" fill="#f87171"/>' +
        '<line x1="160" y1="154" x2="272" y2="212" stroke="#4ade80" stroke-width="0.9" opacity="0.75"/>' +
        '<circle cx="272" cy="212" r="3" fill="#4ade80"/>' +
        '<line x1="160" y1="154" x2="218" y2="236" stroke="#4ade80" stroke-width="0.9" opacity="0.75"/>' +
        '<circle cx="218" cy="236" r="3" fill="#4ade80"/>' +
        '<line x1="160" y1="154" x2="158" y2="236" stroke="#4ade80" stroke-width="0.9" opacity="0.75"/>' +
        '<circle cx="158" cy="236" r="3" fill="#4ade80"/>' +
        '<line x1="160" y1="154" x2="92" y2="236" stroke="#4ade80" stroke-width="0.9" opacity="0.75"/>' +
        '<circle cx="92" cy="236" r="3" fill="#4ade80"/>' +
        '<line x1="160" y1="154" x2="48" y2="128" stroke="#4ade80" stroke-width="0.9" opacity="0.75"/>' +
        '<circle cx="48" cy="128" r="3" fill="#4ade80"/>' +
        '<line x1="160" y1="154" x2="48" y2="92" stroke="#4ade80" stroke-width="0.9" opacity="0.75"/>' +
        '<circle cx="48" cy="92" r="3" fill="#4ade80"/>' +
        '<circle cx="160" cy="154" r="8" fill="#131c2e" stroke="#60a5fa" stroke-width="1.8"/>' +
        '<text x="160" y="56" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">2D LiDAR 360 deg (10 Hz)</text>' +
        '<text x="280" y="114" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">glass</text>' +
        '<text x="280" y="186" font-size="10.5" font-weight="400" fill="#f87171" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">inf</text>' +
        '<text x="76" y="188" font-size="10.5" font-weight="400" fill="#a78bfa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">blind</text>' +
        '<text x="160" y="260" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">0.15 m - 12 m | glass returns inf</text>' +
        '<rect x="330" y="52" width="174" height="218" rx="8" fill="#101016" stroke="#242430" stroke-width="1"/>' +
        '<text x="417" y="72" font-size="10.5" font-weight="600" fill="#fbbf24" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">IMU 6-AXIS (100 Hz)</text>' +
        '<polygon points="417,98 449,112 417,126 385,112" fill="#1c1f2e" stroke="#60a5fa" stroke-width="1.5"/>' +
        '<polygon points="385,112 417,126 417,140 385,126" fill="#151824" stroke="#60a5fa" stroke-width="1.3"/>' +
        '<polygon points="449,112 417,126 417,140 449,126" fill="#10131d" stroke="#60a5fa" stroke-width="1.3"/>' +
        '<line x1="417" y1="112" x2="462" y2="96" stroke="#f87171" stroke-width="1.8" marker-end="url(#arrR)"/>' +
        '<line x1="417" y1="112" x2="372" y2="96" stroke="#4ade80" stroke-width="1.8" marker-end="url(#arrG)"/>' +
        '<line x1="417" y1="112" x2="417" y2="78" stroke="#60a5fa" stroke-width="1.8" marker-end="url(#arrB)"/>' +
        '<path d="M 402,86 A 16,6 0 1 1 432,86" fill="none" stroke="#fbbf24" stroke-width="1.5" marker-end="url(#arrA)"/>' +
        '<line x1="348" y1="226" x2="486" y2="226" stroke="#a1a1aa" stroke-width="1"/>' +
        '<line x1="348" y1="226" x2="348" y2="168" stroke="#a1a1aa" stroke-width="1"/>' +
        '<line x1="348" y1="224" x2="482" y2="174" stroke="#f87171" stroke-width="2"/>' +
        '<line x1="348" y1="224" x2="482" y2="220" stroke="#4ade80" stroke-width="2"/>' +
        '<text x="480" y="170" font-size="10.5" font-weight="400" fill="#f87171" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">41.2 deg</text>' +
        '<text x="480" y="214" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">cal ~0 deg</text>' +
        '<text x="417" y="246" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">bias_z = +0.012 rad/s</text>' +
        '<text x="417" y="260" font-size="10.5" font-weight="400" fill="#64748b" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">3 s boot cal removes</text>' +
        '<rect x="520" y="52" width="178" height="218" rx="8" fill="#101016" stroke="#242430" stroke-width="1"/>' +
        '<text x="609" y="72" font-size="10.5" font-weight="600" fill="#f87171" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">TIMESTAMP SKEW</text>' +
        '<line x1="546" y1="138" x2="672" y2="138" stroke="#4ade80" stroke-width="2.4"/>' +
        '<line x1="548" y1="158" x2="670" y2="118" stroke="#f87171" stroke-width="2" stroke-dasharray="5 3"/>' +
        '<circle cx="609" cy="138" r="4" fill="#f4f4f6"/>' +
        '<path d="M 656,138 A 47,47 0 0 0 652,124" fill="none" stroke="#fbbf24" stroke-width="1.6"/>' +
        '<text x="609" y="102" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">w = 1.0 rad/s</text>' +
        '<text x="609" y="182" font-size="10.5" font-weight="400" fill="#fbbf24" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">50 ms -&gt; 2.86 deg</text>' +
        '<text x="609" y="200" font-size="10.5" font-weight="400" fill="#f87171" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">60 ms -&gt; 3.44 deg</text>' +
        '<text x="609" y="232" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Stamp at capture,</text>' +
        '<text x="609" y="248" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">not USB arrival!</text>' +
        '</svg>',
      legend: [{ label: "LiDAR", value: "360 deg @ 10 Hz (0.15-12 m)" }, { label: "Blind Spots", value: "Glass passes inf; posts occlude" }, { label: "Gyro Bias", value: "+0.012 rad/s = 41.2 deg / 60 s" }, { label: "Clock Skew", value: "50 ms @ 1 rad/s = 2.86 deg smear" }],
      caption: "Stationary IMU bias subtraction and accurate capture timestamps keep corridor walls crisp during spinning turns."
    },
    rob_ch08_l02: {
      title: "EKF Fusion & Covariance Shrinkage",
      kind: "Sensor Geometry",
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 300">' +
        '<defs>' +
        '<pattern id="bpgrid" width="30" height="30" patternUnits="userSpaceOnUse">' +
        '<path d="M 30 0 L 0 0 0 30" fill="none" stroke="#15151c" stroke-width="1"/>' +
        '</pattern>' +
        '<marker id="arrB" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#60a5fa"/>' +
        '</marker>' +
        '<marker id="arrG" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#4ade80"/>' +
        '</marker>' +
        '<marker id="arrA" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#fbbf24"/>' +
        '</marker>' +
        '<marker id="arrR" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#f87171"/>' +
        '</marker>' +
        '<marker id="arrP" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a78bfa"/>' +
        '</marker>' +
        '<marker id="arrM" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a1a1aa"/>' +
        '</marker>' +
        '</defs>' +
        '<rect width="720" height="300" fill="#09090d"/>' +
        '<rect width="720" height="300" fill="url(#bpgrid)"/>' +
        '<line x1="20" y1="30" x2="700" y2="30" stroke="#242430" stroke-width="1"/>' +
        '<text x="24" y="22" font-size="11.5" font-weight="600" fill="#f4f4f6" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">EKF SENSOR FUSION: GAUSSIAN COVARIANCE ELLIPSES</text>' +
        '<text x="696" y="22" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">CH 8.2</text>' +
        '<line x1="44" y1="242" x2="424" y2="242" stroke="#a1a1aa" stroke-width="1.2" marker-end="url(#arrM)"/>' +
        '<line x1="44" y1="242" x2="44" y2="48" stroke="#a1a1aa" stroke-width="1.2" marker-end="url(#arrM)"/>' +
        '<text x="418" y="258" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Heading theta (rad)</text>' +
        '<text x="54" y="58" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Uncertainty (y)</text>' +
        '<ellipse cx="164" cy="148" rx="108" ry="62" transform="rotate(-14 164 148)" fill="#60a5fa18" stroke="#60a5fa" stroke-width="2" stroke-dasharray="6 4"/>' +
        '<ellipse cx="164" cy="148" rx="54" ry="31" transform="rotate(-14 164 148)" fill="none" stroke="#60a5fa" stroke-width="1" opacity="0.6"/>' +
        '<circle cx="164" cy="148" r="5" fill="#60a5fa"/>' +
        '<text x="116" y="86" font-size="10.5" font-weight="600" fill="#60a5fa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Odom Predict</text>' +
        '<text x="116" y="100" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">P = 0.04 rad^2</text>' +
        '<ellipse cx="308" cy="134" rx="44" ry="84" transform="rotate(8 308 134)" fill="#fbbf2418" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4 3"/>' +
        '<ellipse cx="308" cy="134" rx="22" ry="42" transform="rotate(8 308 134)" fill="none" stroke="#fbbf24" stroke-width="1" opacity="0.55"/>' +
        '<line x1="156" y1="148" x2="172" y2="148" stroke="#60a5fa" stroke-width="1"/>' +
        '<line x1="164" y1="140" x2="164" y2="156" stroke="#60a5fa" stroke-width="1"/>' +
        '<line x1="300" y1="134" x2="316" y2="134" stroke="#fbbf24" stroke-width="1"/>' +
        '<line x1="308" y1="126" x2="308" y2="142" stroke="#fbbf24" stroke-width="1"/>' +
        '<circle cx="308" cy="134" r="5" fill="#fbbf24"/>' +
        '<text x="354" y="74" font-size="10.5" font-weight="600" fill="#fbbf24" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">IMU Update</text>' +
        '<text x="354" y="88" font-size="10.5" font-weight="400" fill="#fbbf24" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">R = 0.01 rad^2</text>' +
        '<ellipse cx="278" cy="137" rx="34" ry="26" transform="rotate(-8 278 137)" fill="#4ade8030" stroke="#4ade80" stroke-width="2.6"/>' +
        '<ellipse cx="278" cy="137" rx="17" ry="13" transform="rotate(-8 278 137)" fill="none" stroke="#4ade80" stroke-width="1"/>' +
        '<circle cx="278" cy="137" r="5" fill="#4ade80" stroke="#09090d" stroke-width="1"/>' +
        '<line x1="170" y1="147" x2="270" y2="138" stroke="#4ade80" stroke-width="1.8" marker-end="url(#arrG)"/>' +
        '<text x="218" y="132" font-size="10.5" font-weight="600" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">K = 0.80</text>' +
        '<text x="274" y="186" font-size="10.5" font-weight="600" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Fused EKF Posterior</text>' +
        '<text x="274" y="200" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">P_new = 0.008 rad^2</text>' +
        '<rect x="444" y="48" width="252" height="222" rx="8" fill="#101016" stroke="#242430" stroke-width="1"/>' +
        '<text x="460" y="70" font-size="10.5" font-weight="600" fill="#60a5fa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">EKF PREDICT / UPDATE LOOP</text>' +
        '<rect x="460" y="84" width="220" height="44" rx="6" fill="#131c2e" stroke="#60a5fa" stroke-width="1.4"/>' +
        '<text x="570" y="103" font-size="10.5" font-weight="600" fill="#60a5fa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">1. Predict (grows P)</text>' +
        '<text x="570" y="118" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">P = F P F^T + Q</text>' +
        '<rect x="460" y="140" width="220" height="44" rx="6" fill="#101f19" stroke="#4ade80" stroke-width="1.4"/>' +
        '<text x="570" y="159" font-size="10.5" font-weight="600" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">2. Update (shrinks P)</text>' +
        '<text x="570" y="174" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">K = P / (P + R) = 0.80</text>' +
        '<line x1="570" y1="128" x2="570" y2="138" stroke="#4ade80" stroke-width="1.5" marker-end="url(#arrG)"/>' +
        '<line x1="460" y1="202" x2="680" y2="202" stroke="#242430" stroke-width="1"/>' +
        '<text x="460" y="222" font-size="10.5" font-weight="600" fill="#a78bfa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">robot_localization mask:</text>' +
        '<text x="460" y="240" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">/odom -&gt; vx (no double count)</text>' +
        '<text x="460" y="256" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">/imu  -&gt; vyaw (yaw rate)</text>' +
        '</svg>',
      legend: [{ label: "Prediction", value: "1.00 rad, P = 0.04 rad^2" }, { label: "IMU Meas", value: "1.12 rad, R = 0.01 rad^2" }, { label: "Kalman Gain", value: "K = 0.80 -> fused 1.096 rad" }, { label: "Posterior", value: "P_new = 0.008 (sharper than both)" }],
      caption: "Fusing wide wheel odometry with a sharper IMU gyro shrinks covariance below either individual sensor without double-counting drift."
    },
    rob_ch08_l03: {
      title: "Log-Odds Raycast & Loop Closure",
      kind: "Sensor Geometry",
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 300">' +
        '<defs>' +
        '<pattern id="bpgrid" width="30" height="30" patternUnits="userSpaceOnUse">' +
        '<path d="M 30 0 L 0 0 0 30" fill="none" stroke="#15151c" stroke-width="1"/>' +
        '</pattern>' +
        '<marker id="arrB" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#60a5fa"/>' +
        '</marker>' +
        '<marker id="arrG" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#4ade80"/>' +
        '</marker>' +
        '<marker id="arrA" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#fbbf24"/>' +
        '</marker>' +
        '<marker id="arrR" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#f87171"/>' +
        '</marker>' +
        '<marker id="arrP" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a78bfa"/>' +
        '</marker>' +
        '<marker id="arrM" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a1a1aa"/>' +
        '</marker>' +
        '</defs>' +
        '<rect width="720" height="300" fill="#09090d"/>' +
        '<rect width="720" height="300" fill="url(#bpgrid)"/>' +
        '<line x1="20" y1="30" x2="700" y2="30" stroke="#242430" stroke-width="1"/>' +
        '<text x="24" y="22" font-size="11.5" font-weight="600" fill="#f4f4f6" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">LOG-ODDS OCCUPANCY RAYCAST &amp; SLAM LOOP CLOSURE</text>' +
        '<text x="696" y="22" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">CH 8.3</text>' +
        '<rect x="38" y="56" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="64" y="56" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="90" y="56" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="116" y="56" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="142" y="56" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="168" y="56" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="194" y="56" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="220" y="56" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="246" y="56" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="38" y="82" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="64" y="82" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="90" y="82" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="116" y="82" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="142" y="82" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="168" y="82" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="194" y="82" width="24" height="24" fill="#f8717160" stroke="#f87171" stroke-width="0.9"/>' +
        '<rect x="220" y="82" width="24" height="24" fill="#f8717160" stroke="#f87171" stroke-width="0.9"/>' +
        '<rect x="246" y="82" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="38" y="108" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="64" y="108" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="90" y="108" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="116" y="108" width="24" height="24" fill="#4ade8028" stroke="#2d4c3b" stroke-width="0.9"/>' +
        '<rect x="142" y="108" width="24" height="24" fill="#4ade8028" stroke="#2d4c3b" stroke-width="0.9"/>' +
        '<rect x="168" y="108" width="24" height="24" fill="#4ade8028" stroke="#2d4c3b" stroke-width="0.9"/>' +
        '<rect x="194" y="108" width="24" height="24" fill="#4ade8028" stroke="#2d4c3b" stroke-width="0.9"/>' +
        '<rect x="220" y="108" width="24" height="24" fill="#f8717160" stroke="#f87171" stroke-width="0.9"/>' +
        '<rect x="246" y="108" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="38" y="134" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="64" y="134" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="90" y="134" width="24" height="24" fill="#4ade8028" stroke="#2d4c3b" stroke-width="0.9"/>' +
        '<rect x="116" y="134" width="24" height="24" fill="#4ade8028" stroke="#2d4c3b" stroke-width="0.9"/>' +
        '<rect x="142" y="134" width="24" height="24" fill="#4ade8028" stroke="#2d4c3b" stroke-width="0.9"/>' +
        '<rect x="168" y="134" width="24" height="24" fill="#4ade8028" stroke="#2d4c3b" stroke-width="0.9"/>' +
        '<rect x="194" y="134" width="24" height="24" fill="#4ade8028" stroke="#2d4c3b" stroke-width="0.9"/>' +
        '<rect x="220" y="134" width="24" height="24" fill="#f8717160" stroke="#f87171" stroke-width="0.9"/>' +
        '<rect x="246" y="134" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="38" y="160" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="64" y="160" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="90" y="160" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="116" y="160" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="142" y="160" width="24" height="24" fill="#4ade8028" stroke="#2d4c3b" stroke-width="0.9"/>' +
        '<rect x="168" y="160" width="24" height="24" fill="#4ade8028" stroke="#2d4c3b" stroke-width="0.9"/>' +
        '<rect x="194" y="160" width="24" height="24" fill="#4ade8028" stroke="#2d4c3b" stroke-width="0.9"/>' +
        '<rect x="220" y="160" width="24" height="24" fill="#f8717160" stroke="#f87171" stroke-width="0.9"/>' +
        '<rect x="246" y="160" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="38" y="186" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="64" y="186" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="90" y="186" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="116" y="186" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="142" y="186" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="168" y="186" width="24" height="24" fill="#f8717160" stroke="#f87171" stroke-width="0.9"/>' +
        '<rect x="194" y="186" width="24" height="24" fill="#f8717160" stroke="#f87171" stroke-width="0.9"/>' +
        '<rect x="220" y="186" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="246" y="186" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="38" y="212" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="64" y="212" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="90" y="212" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="116" y="212" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="142" y="212" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="168" y="212" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="194" y="212" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="220" y="212" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<rect x="246" y="212" width="24" height="24" fill="#12121a" stroke="#1f1f2b" stroke-width="0.9"/>' +
        '<line x1="77.0" y1="147.0" x2="204.4" y2="92.4" stroke="#4ade80" stroke-width="1.3" opacity="0.85"/>' +
        '<circle cx="204.4" cy="92.4" r="3.2" fill="#f87171"/>' +
        '<line x1="77.0" y1="147.0" x2="227.79999999999998" y2="118.4" stroke="#4ade80" stroke-width="1.3" opacity="0.85"/>' +
        '<circle cx="227.79999999999998" cy="118.4" r="3.2" fill="#f87171"/>' +
        '<line x1="77.0" y1="147.0" x2="227.79999999999998" y2="144.39999999999998" stroke="#4ade80" stroke-width="1.3" opacity="0.85"/>' +
        '<circle cx="227.79999999999998" cy="144.39999999999998" r="3.2" fill="#f87171"/>' +
        '<line x1="77.0" y1="147.0" x2="227.79999999999998" y2="170.4" stroke="#4ade80" stroke-width="1.3" opacity="0.85"/>' +
        '<circle cx="227.79999999999998" cy="170.4" r="3.2" fill="#f87171"/>' +
        '<line x1="77.0" y1="147.0" x2="204.4" y2="196.4" stroke="#4ade80" stroke-width="1.3" opacity="0.85"/>' +
        '<circle cx="204.4" cy="196.4" r="3.2" fill="#f87171"/>' +
        '<circle cx="77.0" cy="147.0" r="7" fill="#60a5fa" stroke="#f4f4f6" stroke-width="1.4"/>' +
        '<line x1="40" y1="252" x2="268" y2="252" stroke="#a1a1aa" stroke-width="1.5"/>' +
        '<line x1="40" y1="252" x2="108" y2="252" stroke="#4ade80" stroke-width="6"/>' +
        '<line x1="196" y1="252" x2="268" y2="252" stroke="#f87171" stroke-width="6"/>' +
        '<text x="40" y="270" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">-4.0 free</text>' +
        '<text x="154" y="270" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">0.0 unk</text>' +
        '<text x="268" y="270" font-size="10.5" font-weight="400" fill="#f87171" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">+4.0 occ</text>' +
        '<text x="154" y="48" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">5 cm cells: +0.85 / -0.40</text>' +
        '<rect x="312" y="48" width="384" height="226" rx="8" fill="#101016" stroke="#242430" stroke-width="1"/>' +
        '<text x="330" y="70" font-size="10.5" font-weight="600" fill="#a78bfa" text-anchor="start" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">SLAM TOOLBOX POSE-GRAPH LOOP CLOSURE</text>' +
        '<polyline points="368,218 442,218 528,218 618,218 618,134 528,118 442,118 368,128" fill="none" stroke="#4ade80" stroke-width="2.2"/>' +
        '<circle cx="368" cy="218" r="4" fill="#4ade80"/>' +
        '<circle cx="442" cy="218" r="4" fill="#4ade80"/>' +
        '<circle cx="528" cy="218" r="4" fill="#4ade80"/>' +
        '<circle cx="618" cy="218" r="4" fill="#4ade80"/>' +
        '<circle cx="618" cy="134" r="4" fill="#4ade80"/>' +
        '<circle cx="528" cy="118" r="4" fill="#4ade80"/>' +
        '<circle cx="442" cy="118" r="4" fill="#4ade80"/>' +
        '<circle cx="368" cy="128" r="4" fill="#4ade80"/>' +
        '<polyline points="368,218 442,214 528,204 628,194 648,118 558,96 464,92 394,96" fill="none" stroke="#f87171" stroke-width="1.8" stroke-dasharray="5 3"/>' +
        '<circle cx="394" cy="96" r="4.5" fill="#f87171"/>' +
        '<path d="M 368,128 C 334,158 334,188 368,214" fill="none" stroke="#a78bfa" stroke-width="2.4" marker-end="url(#arrP)"/>' +
        '<text x="336" y="174" font-size="10.5" font-weight="700" fill="#a78bfa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">LOOP</text>' +
        '<text x="546" y="244" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Closed: 20x20 m @ 5 cm = 156 KB</text>' +
        '<text x="546" y="260" font-size="10.5" font-weight="400" fill="#f87171" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Open-loop drift (1.4 m wall split)</text>' +
        '<line x1="394" y1="96" x2="371" y2="125" stroke="#a78bfa" stroke-width="1.6" stroke-dasharray="3 2" marker-end="url(#arrP)"/>' +
        '</svg>',
      legend: [{ label: "Log-Odds", value: "l_occ=+0.85, l_free=-0.40" }, { label: "Clamp Bounds", value: "[-4.0, +4.0] clears moved chairs" }, { label: "Map Size", value: "20x20 m @ 0.05 m = ~156 KB" }, { label: "Loop Closure", value: "Snaps 1.4 m odometry drift shut" }],
      caption: "Clamped log-odds raycasting keeps occupancy maps adaptive while pose-graph loop closure eliminates double-wall odometry drift."
    },
    rob_ch08_l04: {
      title: "Nav2 Costmap Inflation, A* & DWB Arcs",
      kind: "Sensor Geometry",
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 300">' +
        '<defs>' +
        '<pattern id="bpgrid" width="30" height="30" patternUnits="userSpaceOnUse">' +
        '<path d="M 30 0 L 0 0 0 30" fill="none" stroke="#15151c" stroke-width="1"/>' +
        '</pattern>' +
        '<marker id="arrB" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#60a5fa"/>' +
        '</marker>' +
        '<marker id="arrG" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#4ade80"/>' +
        '</marker>' +
        '<marker id="arrA" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#fbbf24"/>' +
        '</marker>' +
        '<marker id="arrR" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#f87171"/>' +
        '</marker>' +
        '<marker id="arrP" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a78bfa"/>' +
        '</marker>' +
        '<marker id="arrM" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a1a1aa"/>' +
        '</marker>' +
        '</defs>' +
        '<rect width="720" height="300" fill="#09090d"/>' +
        '<rect width="720" height="300" fill="url(#bpgrid)"/>' +
        '<line x1="20" y1="30" x2="700" y2="30" stroke="#242430" stroke-width="1"/>' +
        '<text x="24" y="22" font-size="11.5" font-weight="600" fill="#f4f4f6" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">NAV2 COSTMAP INFLATION, GLOBAL A* &amp; DWB VELOCITY ARCS</text>' +
        '<text x="696" y="22" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">CH 8.4</text>' +
        '<rect x="28" y="48" width="446" height="224" rx="6" fill="#0d0d14" stroke="#242430" stroke-width="1.4"/>' +
        '<rect x="28" y="48" width="446" height="18" fill="#2b2b36" stroke="#a1a1aa" stroke-width="1"/>' +
        '<rect x="28" y="254" width="446" height="18" fill="#2b2b36" stroke="#a1a1aa" stroke-width="1"/>' +
        '<rect x="198" y="114" width="120" height="92" rx="34" fill="#fbbf241a" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="4 3"/>' +
        '<rect x="214" y="130" width="88" height="60" rx="20" fill="#f8717138" stroke="#f87171" stroke-width="1.6"/>' +
        '<rect x="234" y="148" width="48" height="24" fill="#3b3b4a" stroke="#f4f4f6" stroke-width="1.4"/>' +
        '<text x="258" y="164" font-size="10.5" font-weight="600" fill="#f4f4f6" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">OBS</text>' +
        '<text x="258" y="108" font-size="10.5" font-weight="400" fill="#fbbf24" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">inflation 0.35 m</text>' +
        '<text x="258" y="126" font-size="10.5" font-weight="400" fill="#f87171" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">lethal 0.20 m</text>' +
        '<circle cx="72" cy="146" r="2.2" fill="#60a5fa" opacity="0.8"/>' +
        '<circle cx="80" cy="174" r="2.2" fill="#60a5fa" opacity="0.8"/>' +
        '<circle cx="104" cy="142" r="2.2" fill="#60a5fa" opacity="0.8"/>' +
        '<circle cx="96" cy="178" r="2.2" fill="#60a5fa" opacity="0.8"/>' +
        '<circle cx="68" cy="162" r="2.2" fill="#60a5fa" opacity="0.8"/>' +
        '<circle cx="112" cy="166" r="2.2" fill="#60a5fa" opacity="0.8"/>' +
        '<circle cx="86" cy="134" r="2.2" fill="#60a5fa" opacity="0.8"/>' +
        '<circle cx="98" cy="152" r="2.2" fill="#60a5fa" opacity="0.8"/>' +
        '<circle cx="90" cy="160" r="10" fill="#131c2e" stroke="#60a5fa" stroke-width="2"/>' +
        '<text x="90" y="198" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">AMCL</text>' +
        '<polygon points="432,150 435,157 442,157 436,162 438,169 432,165 426,169 428,162 422,157 429,157" fill="#4ade80"/>' +
        '<text x="432" y="186" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Goal</text>' +
        '<path d="M 98,160 C 148,160 162,86 258,86 C 354,86 368,160 422,160" fill="none" stroke="#a78bfa" stroke-width="2.4" marker-end="url(#arrP)"/>' +
        '<text x="258" y="80" font-size="10.5" font-weight="400" fill="#a78bfa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">A* / Smac global path</text>' +
        '<path d="M 100,160 Q 142,147.2 164,96" fill="none" stroke="#4ade80" stroke-width="2.2"/>' +
        '<path d="M 100,160 Q 142,151.6 164,118" fill="none" stroke="#64748b" stroke-width="1.1"/>' +
        '<path d="M 100,160 Q 142,156.0 164,140" fill="none" stroke="#64748b" stroke-width="1.1"/>' +
        '<path d="M 100,160 Q 142,160.8 164,164" fill="none" stroke="#f87171" stroke-width="1.2"/>' +
        '<path d="M 100,160 Q 142,165.6 164,188" fill="none" stroke="#64748b" stroke-width="1.1"/>' +
        '<path d="M 100,160 Q 142,170.0 164,210" fill="none" stroke="#64748b" stroke-width="1.1"/>' +
        '<text x="162" y="232" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">DWB velocity arcs</text>' +
        '<rect x="492" y="48" width="204" height="224" rx="8" fill="#101016" stroke="#242430" stroke-width="1"/>' +
        '<text x="594" y="70" font-size="10.5" font-weight="600" fill="#60a5fa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">NAV2 PIPELINE (BT)</text>' +
        '<rect x="508" y="84" width="172" height="34" rx="6" fill="#09090d" stroke="#60a5fa" stroke-width="1.4"/>' +
        '<text x="594" y="99" font-size="10.5" font-weight="600" fill="#60a5fa" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif">AMCL Particle Filter</text>' +
        '<text x="594" y="112" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">map -&gt; odom</text>' +
        '<rect x="508" y="128" width="172" height="34" rx="6" fill="#09090d" stroke="#fbbf24" stroke-width="1.4"/>' +
        '<text x="594" y="143" font-size="10.5" font-weight="600" fill="#fbbf24" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif">Layered Costmaps</text>' +
        '<text x="594" y="156" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">inscribed + soft</text>' +
        '<rect x="508" y="172" width="172" height="34" rx="6" fill="#09090d" stroke="#a78bfa" stroke-width="1.4"/>' +
        '<text x="594" y="187" font-size="10.5" font-weight="600" fill="#a78bfa" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif">Global Planner (A*)</text>' +
        '<text x="594" y="200" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">shortest safe path</text>' +
        '<rect x="508" y="216" width="172" height="34" rx="6" fill="#09090d" stroke="#4ade80" stroke-width="1.4"/>' +
        '<text x="594" y="231" font-size="10.5" font-weight="600" fill="#4ade80" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif">Local Controller</text>' +
        '<text x="594" y="244" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">DWB / MPPI /cmd_vel</text>' +
        '<line x1="594" y1="118" x2="594" y2="128" stroke="#a1a1aa" stroke-width="1.4" marker-end="url(#arrM)"/>' +
        '<line x1="594" y1="162" x2="594" y2="172" stroke="#a1a1aa" stroke-width="1.4" marker-end="url(#arrM)"/>' +
        '<line x1="594" y1="206" x2="594" y2="216" stroke="#a1a1aa" stroke-width="1.4" marker-end="url(#arrM)"/>' +
        '</svg>',
      legend: [{ label: "Footprint", value: "0.20 m inscribed lethal zone" }, { label: "Inflation", value: "0.35 m soft centering cost" }, { label: "Global Plan", value: "A* / Smac admissible heuristic" }, { label: "Local Ctrl", value: "DWB arcs @ 10-20 Hz -> /cmd_vel" }],
      caption: "Layered costmaps buffer walls by circumscribed footprint plus soft decay so A* centers paths and DWB scores smooth velocity arcs."
    },
    rob_ch08_l05: {
      title: "Dynamic Replan, Recovery & Docking Cone",
      kind: "Sensor Geometry",
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 300">' +
        '<defs>' +
        '<pattern id="bpgrid" width="30" height="30" patternUnits="userSpaceOnUse">' +
        '<path d="M 30 0 L 0 0 0 30" fill="none" stroke="#15151c" stroke-width="1"/>' +
        '</pattern>' +
        '<marker id="arrB" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#60a5fa"/>' +
        '</marker>' +
        '<marker id="arrG" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#4ade80"/>' +
        '</marker>' +
        '<marker id="arrA" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#fbbf24"/>' +
        '</marker>' +
        '<marker id="arrR" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#f87171"/>' +
        '</marker>' +
        '<marker id="arrP" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a78bfa"/>' +
        '</marker>' +
        '<marker id="arrM" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1 L 7 4 L 0 7 z" fill="#a1a1aa"/>' +
        '</marker>' +
        '</defs>' +
        '<rect width="720" height="300" fill="#09090d"/>' +
        '<rect width="720" height="300" fill="url(#bpgrid)"/>' +
        '<line x1="20" y1="30" x2="700" y2="30" stroke="#242430" stroke-width="1"/>' +
        '<text x="24" y="22" font-size="11.5" font-weight="600" fill="#f4f4f6" text-anchor="start" font-family="system-ui,-apple-system,sans-serif">DYNAMIC REPLAN, RECOVERY &amp; TWO-STAGE DOCKING</text>' +
        '<text x="696" y="22" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">CH 8.5</text>' +
        '<rect x="28" y="48" width="424" height="170" rx="6" fill="#0d0d14" stroke="#242430" stroke-width="1.4"/>' +
        '<line x1="28" y1="68" x2="452" y2="68" stroke="#a1a1aa" stroke-width="2"/>' +
        '<line x1="28" y1="198" x2="452" y2="198" stroke="#a1a1aa" stroke-width="2"/>' +
        '<line x1="82" y1="136" x2="424" y2="136" stroke="#64748b" stroke-width="1.6" stroke-dasharray="5 4"/>' +
        '<circle cx="242" cy="136" r="28" fill="#f8717120" stroke="#f87171" stroke-width="1.4" stroke-dasharray="3 3"/>' +
        '<circle cx="242" cy="136" r="10" fill="#f87171"/>' +
        '<text x="242" y="178" font-size="10.5" font-weight="400" fill="#f87171" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Dynamic obs (0.35 m)</text>' +
        '<path d="M 164,136 L 222,118 L 222,154 Z" fill="#4ade8015" stroke="#4ade80" stroke-width="0.9" stroke-dasharray="2 2"/>' +
        '<path d="M 88,136 C 142,136 172,92 242,92 C 312,92 342,136 420,136" fill="none" stroke="#4ade80" stroke-width="2.4" marker-end="url(#arrG)"/>' +
        '<text x="242" y="86" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Replanned path (5-10 Hz)</text>' +
        '<circle cx="110" cy="136" r="11" fill="#131c2e" stroke="#60a5fa" stroke-width="2"/>' +
        '<line x1="98" y1="136" x2="58" y2="136" stroke="#fbbf24" stroke-width="1.8" marker-end="url(#arrA)"/>' +
        '<text x="78" y="124" font-size="10.5" font-weight="400" fill="#fbbf24" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">BackUp</text>' +
        '<path d="M 96,154 A 18,18 0 1 0 124,154" fill="none" stroke="#a78bfa" stroke-width="1.5" marker-end="url(#arrP)"/>' +
        '<text x="110" y="184" font-size="10.5" font-weight="400" fill="#a78bfa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Spin?</text>' +
        '<rect x="468" y="48" width="226" height="170" rx="8" fill="#101016" stroke="#60a5fa" stroke-width="1.4"/>' +
        '<text x="581" y="68" font-size="10.5" font-weight="600" fill="#60a5fa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">2-STAGE DOCKING BAY</text>' +
        '<path d="M 624,96 L 674,96 L 674,178 L 624,178" fill="none" stroke="#fbbf24" stroke-width="2.6"/>' +
        '<line x1="668" y1="126" x2="668" y2="148" stroke="#4ade80" stroke-width="4"/>' +
        '<polygon points="512,96 664,126 664,148 512,178" fill="#60a5fa18" stroke="#60a5fa" stroke-width="1.2" stroke-dasharray="3 3"/>' +
        '<circle cx="512" cy="137" r="9" fill="#131c2e" stroke="#60a5fa" stroke-width="1.8"/>' +
        '<line x1="521" y1="137" x2="652" y2="137" stroke="#4ade80" stroke-width="2" marker-end="url(#arrG)"/>' +
        '<text x="512" y="198" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">Pre-dock</text>' +
        '<text x="512" y="211" font-size="10.5" font-weight="400" fill="#a1a1aa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">0.60 m out</text>' +
        '<text x="622" y="198" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">&lt;=0.07 m/s</text>' +
        '<text x="622" y="211" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">+/-1 cm</text>' +
        '<text x="581" y="118" font-size="10.5" font-weight="400" fill="#fbbf24" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">0.45 m bay</text>' +
        '<rect x="28" y="232" width="666" height="46" rx="7" fill="#101016" stroke="#242430" stroke-width="1"/>' +
        '<rect x="46" y="242" width="122" height="26" rx="5" fill="#09090d" stroke="#4ade80" stroke-width="1.3"/>' +
        '<text x="107" y="259" font-size="10.5" font-weight="400" fill="#4ade80" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">1. Wait (2 s)</text>' +
        '<rect x="184" y="242" width="122" height="26" rx="5" fill="#09090d" stroke="#60a5fa" stroke-width="1.3"/>' +
        '<text x="245" y="259" font-size="10.5" font-weight="400" fill="#60a5fa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">2. Clear Costmap</text>' +
        '<rect x="344" y="242" width="122" height="26" rx="5" fill="#09090d" stroke="#fbbf24" stroke-width="1.3"/>' +
        '<text x="405" y="259" font-size="10.5" font-weight="400" fill="#fbbf24" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">3. BackUp (0.2 m)</text>' +
        '<rect x="506" y="242" width="122" height="26" rx="5" fill="#09090d" stroke="#a78bfa" stroke-width="1.3"/>' +
        '<text x="567" y="259" font-size="10.5" font-weight="400" fill="#a78bfa" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">4. Spin (max 2x)</text>' +
        '<line x1="168" y1="255" x2="182" y2="255" stroke="#a1a1aa" stroke-width="1.4" marker-end="url(#arrM)"/>' +
        '<line x1="306" y1="255" x2="344" y2="255" stroke="#a1a1aa" stroke-width="1.4" marker-end="url(#arrM)"/>' +
        '<line x1="466" y1="255" x2="504" y2="255" stroke="#a1a1aa" stroke-width="1.4" marker-end="url(#arrM)"/>' +
        '<line x1="628" y1="255" x2="646" y2="255" stroke="#f87171" stroke-width="1.4" marker-end="url(#arrR)"/>' +
        '<text x="668" y="259" font-size="10.5" font-weight="700" fill="#f87171" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">ABRT</text>' +
        '</svg>',
      legend: [{ label: "Clearing", value: "Raytrace clears moving obstacles" }, { label: "Recovery BT", value: "Wait -> Clear -> BackUp -> Spin (2x)" }, { label: "Pre-Dock", value: "Stage 0.60 m out (+/-10 cm)" }, { label: "Final Dock", value: "<=0.07 m/s, +/-1 cm, +/-2 deg" }],
      caption: "Dynamic raytrace clearing, gentle escalating recovery, and two-stage marker alignment turn corridor cruising into reliable docking."
    },
  });
})();
