(function () {
  "use strict";

  window.NCA_SIMS = window.NCA_SIMS || {};
  var S = window.NCA_SIMS;

  function num(v, fallback) {
    var n = Number(v);
    return Number.isFinite(n) ? n : fallback;
  }

  function hasAnyFault(f, ids) {
    for (var i = 0; i < ids.length; i++) {
      if (f[ids[i]]) return ids[i];
    }
    return null;
  }

  /* =====================================================================
     Part 5: Mechanics, Motors and Control (rob_ch05_l01 .. rob_ch05_l06)
     ===================================================================== */

  S.rob_ch05_l02 = {
    solutions: [{duty_pct:60,stall_limit_a:3.6,faults:{}}],
    slug: "rob_ch05_l02",
    mode: "circuit",
    title: "H-Bridge PWM & Safe Stop",
    subtitle: "Clear shoot-through, clamp peak stall current below 3.6 A, and verify safe 20 kHz PWM or active braking.",
    config: { topology: "h_bridge", label: "H-Bridge PWM & Safe Stop" },
    controls: [
      { id: "v_sup", kind: "slider", label: "Motor Rail VM", min: 5, max: 14, step: 0.5, unit: "V" },
      { id: "duty_pct", kind: "slider", label: "PWM Duty", min: 0, max: 100, step: 5, unit: "%" },
      {
        id: "dir",
        kind: "select",
        label: "Bridge State",
        options: [
          { value: "fwd", label: "Forward" },
          { value: "rev", label: "Reverse" },
          { value: "coast", label: "Coast (Safe Off)" },
          { value: "brake", label: "Active Brake" }
        ]
      },
      { id: "stall_limit_a", kind: "slider", label: "Current Limit", min: 1.0, max: 6.0, step: 0.2, unit: "A" }
    ],
    faults: [
      { id: "shoot_through", label: "Shoot-Through Short" },
      { id: "motor_stall", label: "Locked Rotor Stall" },
      { id: "brownout", label: "Rail Brownout" }
    ],
    initialState: {
      v_sup: 12,
      duty_pct: 80,
      dir: "fwd",
      stall_limit_a: 5.0,
      faults: { shoot_through: true, motor_stall: false, brownout: false }
    },
    challenge: {
      label: "Clear all bridge faults, limit current <= 3.6 A, keep VM 6-12.5 V, and run <= 60% PWM (or brake/coast at 0%).",
      check: function (state) {
        var s = state || {};
        var f = s.faults || {};
        var bad = hasAnyFault(f, ["shoot_through", "motor_stall", "brownout"]);
        if (bad) return { passed: false, hint: "Clear fault (" + bad + ") to restore dead-time and rail protection." };
        var vm = num(s.v_sup, 0);
        if (vm < 6 || vm > 12.5) return { passed: false, hint: "Keep motor rail VM between 6 V and 12.5 V." };
        if (num(s.stall_limit_a, 99) > 3.6) return { passed: false, hint: "Clamp Current Limit to 3.6 A or lower to protect the H-bridge during stall." };
        var duty = num(s.duty_pct, 0);
        if (s.dir === "coast" || s.dir === "brake") {
          if (duty > 0) return { passed: false, hint: "Drop PWM Duty to 0% for clean safe-stop in " + s.dir + " mode." };
          return { passed: true, hint: "PASS: Safe-stop verified with clamped stall protection and zero shoot-through." };
        }
        if (duty < 25 || duty > 60) return { passed: false, hint: "Set PWM Duty between 25% and 60% for safe loaded bench operation." };
        return { passed: true, hint: "PASS: H-bridge driving safely inside 3.6 A limit and thermal budget." };
      }
    }
  };

})();

(function () {
  "use strict";
  const { experiment, series, plot, lanes, chain } = window.NcaSimEngine;

  experiment("rob_ch05_l01","Climb a ramp","Drive a 2 kg rover up 10° on 50 mm radius wheels with 20 mN·m total input at 3000 rpm and 80% transmission efficiency.",
    [["ratio","Gear reduction",6,4,60],["slope","Ramp angle (°)",10,5,25]],
    [["Get twice the required torque on a 10° slope.",{ratio:24},"Increase reduction."],
     ["Keep that margin at 20° and go faster than 0.32 m/s.",{ratio:44,slope:20},"Balance speed and torque."]],
    s=>{
      const need=2*9.81*.05*Math.sin(s.slope*Math.PI/180), margin=.016*s.ratio/need, speed=5*Math.PI/s.ratio;
      return {drawing:plot("Torque margin vs reduction · green speed (m/s) · orange target","Ratio",series(s.ratio,i=>[i+1,.016*(i+1)/need]),2,series(s.ratio,i=>[i+1,5*Math.PI/(i+1)])),
        readings:{Margin:margin.toFixed(2),Speed:speed.toFixed(3)+" m/s",Required:need.toFixed(3)+" N·m"},pass:[margin>=2&&s.slope===10,margin>=2&&s.slope===20&&speed>.32]};
    });

  experiment("rob_ch05_l03","Decode quadrature","Count rising A edges or all transitions for a 100-cycle encoder over one second.",
    [["cycles","Cycles per second",4,1,16],["reverse","Reverse rotation",false],["full","Count all edges",false]],
    [["Read 32 positive counts.",{cycles:8,full:true},"Use ×4 decoding."],
     ["Measure −6 rpm with 40 negative counts.",{cycles:10,reverse:true,full:true},"Swap the lead channel."]],
    s=>{
      const dir=s.reverse?-1:1,count=dir*s.cycles*(s.full?4:1);
      const high=phase=>series(s.cycles,i=>[4*i+phase,4*i+phase+2]);
      return {drawing:lanes("High intervals in quarter cycles",4*s.cycles,[["A",high(s.reverse?1:0)],["B",high(s.reverse?0:1)],
        ["Count",series(Math.abs(count),i=>{const x=s.full?i:4*i+(s.reverse?1:0);return [x,x+.2,"ok"];})]]),
        readings:{Counts:count,Speed:(dir*s.cycles*.6).toFixed(1)+" rpm"},pass:[count===32,count===-40]};
    });

  experiment("rob_ch05_l04","Wheel speed feedback","Tune a PI controller with optional derivative damping on a first-order motor. Load increases after 1.5 seconds.",
    [["kp","Proportional gain",.3,0,8,.1],["ki","Integral gain",0,0,12,.5],["kd","Derivative gain",0,0,.3,.01],["delay","Add 100 ms delay",false]],
    [["End within 3 rpm of 100 with under 10% overshoot.",{kp:2,ki:8},"Add integral action to reject the load."],
     ["Meet the same limits with delayed feedback.",{kp:1,ki:5,delay:true},"Reduce gains to recover stability."]],
    s=>{
      let rpm=0, sum=0, prev=0, peak=0;
      const samples=[];
      for(let i=0;i<=300;i++){
        samples.push([i/100,rpm]);
        peak=Math.max(peak,rpm);
        const measured=samples[Math.max(0,i-(s.delay?10:0))][1],err=100-measured;
        const raw=s.kp*err+s.ki*sum-s.kd*(measured-prev)*100;
        const drive=Math.max(0,Math.min(180,raw));
        if(raw===drive||(raw>180&&err<0)||(raw<0&&err>0))sum+=err/100;
        prev=measured;
        rpm+=(drive-(i>=150?20:0)-rpm)*(1-Math.exp(-.01/.2));
      }
      const error=Math.abs(100-samples[300][1]),ok=error<=3&&peak<110;
      return {drawing:plot("Wheel speed (rpm) · target 100","Time (s)",samples,100),
        readings:{"Final error":error.toFixed(2)+" rpm",Overshoot:Math.max(0,peak-100).toFixed(2)+"%"},pass:[ok,ok&&s.delay]};
    });

  experiment("rob_ch05_l05","Differential drive arcs","Run two wheels 0.4 m apart for two seconds. Compare signed wheel travel to the resulting heading.",
    [["left","Left speed (cm/s)",10,-40,40],["right","Right speed (cm/s)",30,-40,40]],
    [["Move straight for 60 cm.",{left:30},"Equalize both wheels."],
     ["Spin in place through 2 radians.",{left:-20,right:20},"Use opposite wheel speeds."]],
    (s,k)=>{
      const theta=(s.right-s.left)/20,d=s.right+s.left;
      const arc=series(51,i=>{const a=theta*i/50;return theta?[d*Math.sin(a)/theta,d*(1-Math.cos(a))/theta]:[d*i/50,0];});
      const [x,y]=arc[50];
      return {drawing:k.txt(20,26,"Plan view · arrow shows final heading")+k.path(arc.map(([a,b],i)=>(i?"L":"M")+(360+a)+" "+(140-b)).join(" "))
        +k.circle(360,140,5)+k.arrow(360+x,140-y,360+x+25*Math.cos(theta),140-y-25*Math.sin(theta),k.pal.ok,4),
        readings:{Heading:theta.toFixed(2)+" rad",Travel:d+" cm"},pass:[theta===0&&d===60,theta===2&&d===0]};
    });

  experiment("rob_ch05_l06","Emergency stopping distance","Model a 200 ms reaction delay followed by constant braking on a level track.",
    [["speed","Speed (m/s)",2,.1,3,.1],["brake","Deceleration (m/s²)",1,.5,5,.5]],
    [["Stop within one metre.",{speed:1},"Reduce initial speed."],
     ["Stop within one metre from 2 m/s or faster.",{brake:4},"Increase deceleration."]],
    s=>{
      const coast=.2*s.speed,end=coast+s.speed**2/(2*s.brake);
      return {drawing:lanes("Distance in metres · orange reaction, blue braking",Math.max(1.2,end),[["Motion",[[0,coast,"warn"],[coast,end]]],["Obstacle",[[1,1.1,"err"]]]]),
        readings:{Stop:end.toFixed(3)+" m",Margin:(1-end).toFixed(3)+" m"},pass:[end<=1,end<=1&&s.speed>=2]};
    });

  experiment("rob_ch06_l01","Service restart budget","A dependency becomes available at 8 seconds. The service fails immediately until then. Allow at most three starts in any 10 seconds.",
    [["interval","Restart delay (s)",1,1,10],["retry","Restart on failure",false]],
    [["Reach a successful start.",{retry:true,interval:5},"Enable retries and space starts."],
     ["Recover exactly at 8 seconds using three starts.",{retry:true,interval:4},"Use both retries."]],
    s=>{
      const starts=[0];
      while(s.retry&&starts.length<3&&starts.at(-1)<8)starts.push(starts.at(-1)+s.interval);
      const last=starts.at(-1);
      return {drawing:lanes("Service attempts (s)",17,[["Unavailable",[[0,8,"warn"]]],["Starts",starts.map(t=>[t,t+.4,t>=8?"ok":"err"])],["Active",last>=8?[[last,17,"ok"]]:[]]]),
        readings:{Recovery:last>=8?last+" s":"Failed",Starts:starts.length},pass:[last>=8,last===8&&starts.length===3]};
    });

  experiment("rob_ch06_l02","ROS graph discovery","Connect the camera publisher to a detector on domain 7 using matching resolved topic names and message types.",
    [["domain","Camera domain",3,0,10],["remap","Map /raw to /image",false],["type","Use Image on both ends",false]],
    [["Discover the publisher on domain 7.",{domain:7},"Match the domain IDs."],
     ["Deliver images to the subscriber.",{domain:7,remap:true,type:true},"Match topic and type as well."]],
    s=>{
      const discover=s.domain===7,linked=discover&&s.remap&&s.type;
      return {drawing:chain("Graph discovery and matching",[["Camera","Domain "+s.domain,discover],["Topic",s.remap?"/image":"/raw",s.remap],["Type",s.type?"Image":"String",s.type],["Detector",linked?"Receiving":"Silent",linked]]),
        readings:{Discovered:discover,Connected:linked},pass:[discover,linked]};
    });

  experiment("rob_ch06_l03","Feedback QoS and cancellation","A reliable feedback reader requires a reliable writer. Independently, the action server checks accepted cancellations at fixed intervals.",
    [["poll","Cancel poll (ms)",300,10,400,10],["reliable","Offer reliable feedback",false]],
    [["Match the feedback subscription.",{reliable:true},"Meet requested reliability."],
     ["Match it and bound cancellation wait to 50 ms.",{reliable:true,poll:40},"Poll more frequently."]],
    s=>({drawing:lanes("Feedback every 50 ms · independent cancel polls",410,[["Published",series(8,i=>[50*i,50*i+8])],
      ["Compatible",s.reliable?series(8,i=>[50*i,50*i+8,"ok"]):[]],["Cancel checks",series(Math.floor(400/s.poll),i=>[(i+1)*s.poll,(i+1)*s.poll+5,"warn"])]]),
      readings:{"QoS match":s.reliable,"Poll bound":s.poll+" ms"},pass:[s.reliable,s.reliable&&s.poll<=50]}));

  experiment("rob_ch06_l04","Compose TF frames","Transform a point 2 m ahead of a sensor at (1, 0) in the base frame into the map frame. Base and map origins coincide.",
    [["yaw","Base yaw (°)",0,-180,180,5],["mount","Sensor yaw (°)",0,-180,180,5]],
    [["Place the point at (0, 3).",{yaw:90},"Rotate the base by a quarter turn."],
     ["Place it at (−2, 1).",{yaw:90,mount:90},"Turn the sensor relative to the base."]],
    (s,k)=>{
      const a=s.yaw*Math.PI/180,b=a+s.mount*Math.PI/180,dx=Math.cos(a),dy=Math.sin(a),x=dx+2*Math.cos(b),y=dy+2*Math.sin(b);
      return {drawing:k.txt(20,23,"Map +x right, +y up · blue base to sensor, green sensor to point")
        +k.line(220,142,500,142)+k.line(360,31,360,252)+k.arrow(360,142,360+35*dx,142-35*dy,k.pal.sig,4)
        +k.arrow(360+35*dx,142-35*dy,360+35*x,142-35*y,k.pal.ok,4),
        readings:{X:x.toFixed(2),Y:y.toFixed(2)},pass:[Math.hypot(x,y-3)<.01,Math.hypot(x+2,y-1)<.01]};
    });

  experiment("rob_ch06_l05","Serial bridge cycle","Transmit 64 bytes total over 8N1 UART, then spend 1 ms updating the controller.",
    [["baud","Line rate (kbaud)",57.6,57.6,460.8,57.6],["hz","Loop frequency (Hz)",200,50,400,50]],
    [["Fit the loop within its deadline.",{baud:230.4},"Raise baud rate."],
     ["Fit a 400 Hz loop.",{baud:460.8,hz:400},"Budget ten bits per byte plus compute time."]],
    s=>{
      const tx=640/s.baud,period=1000/s.hz,slack=period-tx-1;
      return {drawing:lanes("Read, update, write (ms)",Math.max(period,tx+1),[["Read",[[0,tx/2]]],["Update",[[tx/2,tx/2+1,"warn"]]],
        ["Write",[[tx/2+1,tx+1]]],["Period",[[0,period,slack>=0?"ok":"err"]]]]),readings:{Slack:slack.toFixed(3)+" ms"},pass:[slack>=0,slack>=0&&s.hz===400]};
    });

  experiment("rob_ch06_l06","Replay a bag","A recorded stream contains 20 messages per second. One callback takes 30 ms. Track backlog until the last arrival.",
    [["rate","Playback multiplier",3,.5,4,.5],["fast","Reduce callback to 10 ms",false]],
    [["Avoid callback backlog.",{rate:1},"Slow down playback."],
     ["Replay at four times speed without backlog.",{rate:4,fast:true},"Shorten the callback."]],
    s=>{
      const work=s.fast?10:30,gap=50/s.rate,wait=Math.max(0,work-gap)*19;
      return {drawing:plot("Callback wait (ms)","Message index",series(20,i=>[i,wait*i/19]),gap),
        readings:{"Last wait":wait.toFixed(2)+" ms",Interval:gap.toFixed(2)+" ms"},pass:[!wait,!wait&&s.rate===4]};
    });


  experiment("rob_ch07_l01","Physics step stability","Integrate exponential decay with a 10 ms time constant using forward Euler. Compare with the exact solution.",
    [["step","Time step (ms)",22,1,25],["sub","Four substeps",false]],
    [["Keep the first 12 steps bounded and decaying.",{step:14},"Use a step below twice the time constant."],
     ["At a 20 ms outer step get first-step absolute error below 0.08.",{step:20,sub:true},"Subdivide the step."]],
    s=>{
      const n=s.sub?4:1, factor=(1-s.step/(10*n))**n, error=Math.abs(factor-Math.exp(-s.step/10));
      return {drawing:plot("Euler in blue · exact in green","Time (ms)",series(13,i=>[i*s.step,factor**i]),0,series(13,i=>[i*s.step,Math.exp(-i*s.step/10)])),
        readings:{"Step multiplier":factor.toFixed(4),Error:error.toFixed(4)},pass:[Math.abs(factor)<1,error<.08&&s.step===20]};
    });

  experiment("rob_ch07_l02","Sensor noise sweep","Average noisy samples of a fixed distance. The same seeded sequence is used on each run.",
    [["noise","Noise amplitude (cm)",12,1,15],["window","Moving average samples",1,1,12]],
    [["Bring RMS error below 4 cm.",{noise:4},"Reduce amplitude or average samples."],
     ["Keep RMS below 4 cm at amplitude 12 cm.",{window:12},"Increase the averaging window."]],
    (s,k)=>{
      const rand=k.rand(103), raw=series(92,()=>s.noise*(2*rand()-1));
      const avg=series(80,i=>[i,raw.slice(i,i+s.window).reduce((a,b)=>a+b,0)/s.window]);
      const rms=Math.sqrt(avg.reduce((a,p)=>a+p[1]**2,0)/avg.length);
      return {drawing:plot("Distance error (cm) · green averaged","Sample",series(80,i=>[i,raw[i+s.window-1]]),0,avg),
        readings:{RMS:rms.toFixed(2)+" cm"},pass:[rms<4,rms<4&&s.noise===12]};
    });

  experiment("rob_ch07_l03","SIL watchdog regression","Replay 12 communication gaps. A gap over 100 ms requires a stop within 120 ms. Gaps of 80 ms or less must keep running.",
    [["timeout","Timeout (ms)",160,40,180,5],["latency","Dispatch delay (ms)",30,0,50,5]],
    [["Detect every long gap.",{timeout:100},"Lower the watchdog threshold."],
     ["Avoid false stops and meet the response deadline in every trial.",{timeout:90,latency:10},"Watch the shortest gap and total response time."]],
    s=>{
      const gaps=[20,135,65,80,220,110,70,145,60,185,50,120], stop=s.timeout+s.latency;
      const missed=gaps.filter(g=>g>100&&g<=s.timeout).length;
      const failed=gaps.filter(g=>g>100?g<=s.timeout||stop>120:g>s.timeout).length;
      return {drawing:plot("Gap duration (ms) · orange watchdog threshold · green response time","Trial",gaps.map((g,i)=>[i+1,g]),s.timeout,[[1,stop],[12,stop]]),
        readings:{Missed:missed,Failed:failed,Response:stop+" ms"},pass:[!missed,!failed]};
    });

  experiment("rob_ch07_l04","Fit the hardware response","Fit gain and delay to a recorded ramp with a dead interval before motion.",
    [["gain","Velocity gain",.6,.4,1.4,.05],["lag","Start delay (ms)",0,0,300,10]],
    [["Reduce mean absolute position error below 5 cm.",{gain:1,lag:100},"Match the slope first."],
     ["Match all samples to within 1 mm.",{gain:1,lag:120},"Align the starting times."]],
    s=>{
      const trace=(g,d)=>series(51,i=>[20*i,Math.max(0,20*i-d)*g/10]);
      const sim=trace(s.gain,s.lag), real=trace(1,120), err=real.map((p,i)=>Math.abs(p[1]-sim[i][1])), mean=err.reduce((a,b)=>a+b)/err.length;
      return {drawing:plot("Travel (cm) · blue simulated, green hardware fixture","ms",sim,null,real),
        readings:{MAE:mean.toFixed(2)+" cm",Max:Math.max(...err).toFixed(2)+" cm"},pass:[mean<5,Math.max(...err)<.1]};
    });

  experiment("rob_ch07_l05","Tail latency gate","Use nearest-rank p95 and compare it with a separate worst-case deadline over 20 runs.",
    [["slow","Slow runs",4,0,10],["tail","Slow duration (ms)",250,90,300,10]],
    [["Meet p95 of 100 ms or less.",{slow:1},"At most one slow run can exceed the gate."],
     ["Keep at least two slow runs and meet both p95 and a 120 ms maximum.",{tail:100},"Reduce the slow path duration."]],
    s=>{
      const sorted=series(20,i=>i>=20-s.slow?s.tail:60+i);
      return {drawing:plot("Sorted runtime (ms) · p95 at rank 19","Rank",sorted.map((v,i)=>[i+1,v]),100),
        readings:{p95:sorted[18]+" ms",Max:sorted[19]+" ms"},pass:[sorted[18]<=100,s.slow>=2&&sorted[18]<=100&&sorted[19]<=120]};
    });

  experiment("rob_ch08_l01","Deskew a moving scan","Scan a straight wall while translating toward it. Correct each range with its acquisition time.",
    [["speed","Travel (m/s)",1,.1,2,.1],["duration","Sweep (ms)",150,50,250,10],["correct","Deskew points",false]],
    [["Keep skew below 5 cm.",{speed:.2},"Slow the scanner platform."],
     ["Stay below 1 cm at 2 m/s over a 200 ms sweep.",{speed:2,duration:200,correct:true},"Use time-aligned odometry."]],
    (s,k)=>{
      const shift=s.speed*s.duration/10, error=s.correct?0:shift;
      return {drawing:k.txt(20,25,"Wall in plan view · orange raw points, green reconstructed")+k.line(550,40,550,240)
        +series(21,i=>k.circle(550-shift*i/2,40+i*10,4,{fill:k.pal.warn})+k.circle(550-error*i/2,40+i*10,2.5,{fill:k.pal.ok})).join(""),
        readings:{Skew:error.toFixed(2)+" cm",Travel:shift.toFixed(2)+" cm"},pass:[error<5,error<1&&s.speed===2&&s.duration===200]};
    });

  experiment("rob_ch08_l02","Scalar Kalman update","Fuse a 2 m prediction and a 4 m measurement using independent uncertainties.",
    [["p","Prior variance (m²)",1,1,10],["r","Sensor variance (m²)",9,1,10]],
    [["Give the measurement half the weight.",{r:1},"Match variances."],
     ["Reach 3.8 m with posterior variance below 1 m².",{p:9,r:1},"Increase prior uncertainty."]],
    s=>{
      const gain=s.p/(s.p+s.r),x=2+2*gain,v=s.p*s.r/(s.p+s.r);
      const pdf=(mu,sq)=>series(101,i=>[i/10,Math.exp(-((i/10-mu)**2)/(2*sq))/Math.sqrt(2*Math.PI*sq)]);
      return {drawing:plot("Probability density · blue prior, green posterior","Position (m)",pdf(2,s.p),null,pdf(x,v)),
        readings:{Estimate:x.toFixed(3)+" m",Gain:gain.toFixed(3),Variance:v.toFixed(3)+" m²"},pass:[gain===.5,x>=3.8&&v<1]};
    });

  experiment("rob_ch08_l03","Occupancy evidence","Start with even odds. Each hit multiplies odds by three and each miss halves them.",
    [["hits","Obstacle hits",0,0,8],["misses","Clear readings",3,0,8]],
    [["Raise occupancy above 90%.",{hits:5},"Add obstacle readings."],
     ["Bring it below 10% despite two hits.",{hits:2,misses:7},"Add enough misses to overcome the hits."]],
    (s,k)=>{
      const odds=3**s.hits/2**s.misses,p=odds/(1+odds);
      return {drawing:k.txt(20,25,"Occupancy grid · center cell brightness follows posterior probability")
        +series(45,i=>k.rect(190+i%9*38,46+Math.floor(i/9)*38,36,36,i===22?{fill:k.pal.warn,"fill-opacity":p,stroke:k.pal.sig}:{})).join(""),
        readings:{Occupied:(100*p).toFixed(2)+"%",Odds:odds.toFixed(4)},pass:[p>.9,p<.1&&s.hits===2]};
    });

  experiment("rob_slam_loop_closure","Close a pose loop","Distribute a measured endpoint residual equally over the edges of a square trajectory.",
    [["weight","Correction (%)",0,0,100,5],["bias","Drift per edge (cm)",12,5,20]],
    [["Reduce endpoint error below 10 cm.",{weight:90},"Raise closure confidence."],
     ["Close a loop with 20 cm drift per edge to within 1 cm.",{weight:100,bias:20},"Apply the full measured residual."]],
    (s,k)=>{
      const residual=s.bias*(1-s.weight/100);
      const path=(b,c)=>k.path([[0,0],[150,0],[150,150],[0,150],[0,0]].map(([x,y],i)=>(i?"L":"M")+(220+x+i*b*2)+" "+(60+y)).join(" "),{stroke:c,"stroke-width":3});
      return {drawing:k.txt(25,30,"Plan view · orange odometry, green optimized poses")+path(s.bias,k.pal.warn)+path(residual,k.pal.ok)+k.circle(220,60,6),
        readings:{Residual:(4*residual).toFixed(1)+" cm",Raw:4*s.bias+" cm"},pass:[4*residual<10,s.bias===20&&4*residual<1]};
    });

  experiment("rob_ch08_l04","Plan through a costmap","Run four-neighbor A* with a Manhattan heuristic. Orange terrain adds a penalty to each traversed cell.",
    [["penalty","Terrain penalty",0,0,8],["block","Close upper passage",false]],
    [
      ["Avoid orange terrain in eight moves.",{penalty:3},"Make the direct shortcut expensive."],
      ["Avoid it with the upper passage closed.",{penalty:5,block:true},"Allow a longer detour."]
    ],
    (s,k)=>{
      const start=19,goal=25,cost={[start]:0},from={},open=new Set([start]);
      const terrain=n=>n>=21&&n<=23, wall=n=>(s.block&&n===13)||n===4||n===31;
      const f=n=>cost[n]+Math.abs(7-n%9)+Math.abs(2-Math.floor(n/9));
      while(open.size){
        const u=[...open].sort((a,b)=>f(a)-f(b))[0];
        open.delete(u);
        if(u===goal)break;
        for(const v of [u-1,u+1,u-9,u+9]){
          if(v<0||v>=45||Math.abs(v%9-u%9)>1||wall(v))continue;
          const g=cost[u]+1+(terrain(v)?s.penalty:0);
          if(g<(cost[v]??Infinity)){cost[v]=g;from[v]=u;open.add(v);}
        }
      }
      const path=[goal];
      while(path.at(-1)!==start)path.push(from[path.at(-1)]);
      const clear=!path.some(terrain);
      return {drawing:k.txt(20,24,"Gray walls · green route · unit movement cost")
        +series(45,i=>{
          const x=190+i%9*38,y=46+Math.floor(i/9)*38;
          return k.rect(x,y,36,36,{fill:k.pal[wall(i)?"muted":terrain(i)?"warn":"card"]})+(path.includes(i)?k.circle(x+18,y+18,6,{fill:k.pal.ok}):"");
        }).join(""),readings:{Moves:path.length-1,Cost:cost[goal]},pass:[clear&&path.length===9,clear&&s.block]};
    });

  experiment("rob_ch08_l05","Docking approach","A fiducial reports lateral error. Correct a fraction of the remaining error on each update and stop when the path is blocked.",
    [["gain","Correction gain",0,0,2,.1],["offset","Start error (cm)",20,5,40],["blocked","Obstacle in path",false]],
    [["Reach less than 1 cm error after five updates.",{gain:.6},"Use feedback near unity."],
     ["Stop for an obstacle despite a valid steering command.",{gain:.8,blocked:true},"Inject an obstacle with feedback enabled."]],
    s=>{
      const pts=series(6,i=>[i,s.offset*(1-(s.blocked?0:s.gain))**i]);
      return {drawing:plot("Signed docking error (cm)","Update",pts,0),readings:{Error:pts[5][1].toFixed(2)+" cm",Mode:s.blocked?"Stop":"Approach"},
        pass:[Math.abs(pts[5][1])<1,s.blocked&&s.gain>0&&pts[5][1]===s.offset]};
    });


  const bridge = window.NCA_SIMS.rob_ch05_l02;
  bridge.missions = [bridge.challenge, {
    label: "Stop the wheel using active braking at zero duty without shoot-through.",
    check: (s,o)=>({passed:o.data.dir==="brake"&&!o.data.shoot&&s.duty_pct===0&&o.data.stopS>0,
      hint:o.meters[0].v+" on the shaft. Clear bridge faults, zero duty and select active brake."})
  }];
  bridge.solutions.push({dir:"brake",duty_pct:0,stall_limit_a:3.6,faults:{}});
})();
