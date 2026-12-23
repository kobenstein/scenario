// ============================================================================================================================
// FILM #118 · DRAWING KIT (only for this film). Everything is a pure function of t, draws with Canvas 2D, keeps globalAlpha relative.
//   import * as K from '../lib/f118_kit.mjs';        look at everything:  node tools/kitsheet.mjs  →  /tmp/f118/kitsheet.jpg
//
// HOW TO WORK WITH IT
// · Grain follows the canvas transform. For camera moves use a MAPPING, not ctx.scale:  const Q = (x, y) => [(x - cx) * z + 960, (y - cy) * z + 540];  pass sizes × z.
//   K.cam() (a real transform) only for quiet pushes up to about z 1.2, or for backgrounds.
// · light = [dx, dy] points TOWARDS the light, or a lamp at a place: [x, y, 'p']. Every person, hand and thing takes it. One light hero per picture.
// · Yellow coat = du() / duTop() / sitBack({ who: 'you' }) / hands with SKIN.you + SLEEVE.coat, nobody else. Amber = person, number, check. Cyan = the machine: disc, ring, line.
// · Never create canvases, patterns or ImageData per frame. Paint rich things once: K.plate(key, w, h, paint) or K.bg(ctx, key, paint).
// · Skia ignores unknown font weights without a word: type() snaps to 400 / 500 / 600.
//
// TIME      lerp(a,b,u) · seg(t,a,b) 0…1 · go(t,t0,dur,ease) · E.{out,outQ,outC,in,inQ,io,ioC,sio,sm,back} · spring(t,t0,{f,d}) 0→1 with overshoot · shake(t,t0,{f,d,a}) ring-down after a hit
//           sway(t,phase,speed) −1…1 never still · breath(t,p) 0…1 · flick(t,p) flame · prng(seed)
// COLOUR    P.{night…, indigo…, blue…, core, gold, gold1, gold2, umber…, coat…, skin…, cream, paper…, ink, ink1, cyan, cyanW, cyanM, cyanD, cyanN, mute, dusk} · mixc(a,b,u) · rgba(hex,a)
//           grad(ctx,x0,y0,x1,y1,[pos,col]|col,…) · gradR(ctx,x,y,r,…)
// SHAPES    a shape is a function (ctx,dx,dy) => path:  poly(pts) · blob(pts,k) round through points · circ(x,y,r) · ell(x,y,rx,ry,rot) · rrect(x,y,w,h,r) · join(…shapes) · svg(d,{x,y,s,r})
//           limb(joints,radii,{n,k,capA,capB}) tapered bent form · spine(joints,radii) · curve(pts,k,m) closed contour [x,y,weight,corner] · curveOpen(pts,n) open spline
//           xf(pts,{x,y,s,r,flip}) · polar(x,y,r,a) · ik(ax,ay,bx,by,l1,l2,bend) elbow/knee · persp([TL,TR,BR,BL]) → (u,v) => [x,y]
// PAINT     fill(ctx,shape,style) · clipTo(ctx,shape,fn) · line(ctx,pts,col,w,{a,cap,close,dash}) · wire(ctx,shape,col,w,a)
//           solid(ctx,shape,{fill,light,lit,litW,litA,shade,shadeW,shadeA,rim,rimW,inside}) flat shape with stippled light and shade · form(ctx,contour,{…same, line, lineW}) modelled along its own outline
//           crescent(ctx,shape,vx,vy,w,col,a) grain along one inner edge (inside clipTo) · speck(ctx,x0,y0,x1,y1,col,a) linear grain fade · speckR(ctx,x,y,r0,r1,col,a,{sy}) radial · pat(col,0…LV) grain pattern
//           stipple(ctx,x,y,R,col,a,{pow,top,hole,sy}) big soft grain disc (keep R constant) · patBand, noiseAt (low level)
// LIGHT     glow(ctx,x,y,r,col,a,{hard,sy,dust}) additive · halo(ctx,shape,col,w,a) round an outline · lightDisc(ctx,x,y,r,t,{col,halo,out,a}) source with halo
//           cone(ctx,x,y,w0,w1,h,a,{col,dx}) · shaft(ctx,A,B,t,a,{n}) window quad → patch quad with dust · patch(ctx,[TL,TR,BR,BL],a,{col,cross,op,gap}) window light on a wall
// TYPE      type(ctx,s,x,y,{size,font:'serif'|'sans',weight,col,align,a,track}) → width · textW(s,o)
//           rise(ctx,t,[['ALMOST',t0,col?],…],x,y,{size,font,weight,track,gap,align,col,dur,out}) masked word rise, every word on its own time; out = time it leaves
//           source(ctx,t,t0,'PNAS, 2026',x,y,{size,align,col}) · nameCard(ctx,t,t0,{name,role,date,out},x=110,y=742) paper strip lower left
//
// PEOPLE    du(ctx,x,y,h,t,{pose:'back'|'sitBack'|'stand'|'walk'|'sit'|'crouch'|'up', dir:1|-1, look, light, rim, rimA, phase, stride, hand:[x,y], handF, wind, a}) (x,y) = ground, h = STANDING height
//           person(ctx,x,y,h,t,{wear:'plain'|'jacket'|'dress'|'scrubs'|'doctor'|'child', hair:'round'|'bun'|'pony'|'short'|'long'|'curly', kid:true, pack:true (school bag), …as du}) nobody else wears yellow
//           standBack(ctx,x,y,h,t,{wear,hair,look,wind,arms:'down'|'front',turn,light}) · sitBack(ctx,x,y,h,t,{who:'you'|'other',hair,lights:[[dx,dy,col,k],…],phone:{on,side,draw(ctx,w,h)},chair:{fill:{u,col}},look,tilt})
//           bustBack(ctx,x,y,s,t,{hair:'pony'|'long'|'bun'|'short'|'curly'|'hood',lights,tilt}) head and shoulders from behind · duTop(ctx,x,y,s,t) from above at a table (hands2 first)
//           materials: COAT CLOTH WEAR HAIRM · POSES (own pose: (t,o) => joints)
// HANDS     hand(ctx,pose,x,y,s,t,{m:SKIN.you|night|dusk|low, sl:SLEEVE.coat|night|scrubs|low|white, light, r, flip:-1 = left, item:(ctx,K)=>…, sleeveLen, sleeve:false, rimA, …})  (x,y) = the point that matters
//             'type'  thumb on a phone or sheet held at its right edge {tip:[x,y],press}      'hold'  one hand round a phone, thumb free {tip,press}      'grip'  fist on an upright handle (stamp, lever)
//             'pinch' pen, key, card between the fingertips: item: (c,k) => K.pen(c,k.x,k.y,k.s) or K.key(…)      'point' finger tip {press}      'open'  {spread −.5…1.5, curl 0…1 = fist, palmUp, thumbIn}
//           hands2(ctx,x,y,s,t,{item,tipL,tipR,pressL,pressR,m,sl,light,sleeveLen}) both hands on a phone or sheet · digit, palm, sleeve (parts)      units: phone = 150 × 306, s = scale
// THINGS    paper(ctx,x,y,w,h,{r,light,fold:[.5],foldV,ear,lift,shadow,col,inside(ctx,w,h)}) (x,y) = centre · fibreFill(ctx,shape,a) · inkBar(ctx,x,y,w,h,u,{col,seed}) a written line · stroke(ctx,pts,w,u,{col,taper})
//           tickbox(ctx,x,y,size,u,{col,w,seed}) · CHECK + check(ctx,x,y,size,u,{col,w,glow,dry}) → pen tip. THE GESTURE: u runs 0→1 in ≈ .45 s, linear in time (the slowing at the knee is inside); (x,y) = centre of the box
//           bubble(ctx,x,y,w,h,{side:1|-1,m:BUB.you|other|cream|cyan,bend,lean,sq,inside(ctx)}) · dots(ctx,x,y,r,t,col) typing · tag(ctx,x,y,'HUMAN',{a,s,string:[x,y],flat}) · stamp(ctx,x,y,s,u|{lift}) + stampMark(ctx,x,y,s,label,u,{r,col})
//           phone(ctx,x,y,s,{screen,light,rim},(ctx,w,h)=>…) · pen(ctx,x,y,s,a) tip · key(ctx,x,y,s,a,{kind:'house'|'car'}) · mugTop(ctx,x,y,r,t) · drop(ctx,shape,dx,dy,col,a) cast shadow
//           clock(ctx,x,y,r,h,m,{sec,under(ctx)}) wall clock · dial(ctx,x,y,r,t,{text,sec,segs,ticks,crown,face,ink}) stopwatch of light
// PLACES    night(ctx,t,{horizon,hue,glowA,starA,par}) · stars(ctx,t,{a,par,dx,dy}) · flat(ctx,col) · bg(ctx,key,paint) painted once, 2400 × 1360 from (−240,−140)
//           tableTop(ctx,x,y,r,t,{on,lx,ly}) round, from above · floorTop(ctx) boards from above · tableSide(ctx,x,y,w,h) · chair(ctx,x,y,s,{view:'side'|'back',dir,fill:{u,col}}) · lamp(ctx,x,y,s,t,{on,swing,coneW,coneH})
//           windowFrame(ctx,x,y,w,h,t,{sky,cross,inside(ctx)}) · windowSide(ctx,quad,t,{inside(ctx,P)}) in perspective · door(ctx,x,y,w,h,{open 0…1, hinge:-1|1, out(ctx,x0,y0,w,h), spill, glass, vp}) light falls in · hall(ctx,t,{floor,wall,side:{x,vp}})
//           machine(ctx,x,y,r,t,{think 0…1 rings run inwards, on 0…1, k size, burst 0…1 chosen, phase, a}) THE MACHINE
//           leitbild(ctx,t,{cam:[cx,cy,z],rows:[{check,box,bar,glint}×4],du:{dx,dy,k}|false,par,starA,dust,light,dark,page(ctx)}) the thumbnail, alive · LB, LB_BOX geometry of its page
// CHART     plot({x,y,w,h,x0,x1,y0,y1}) → G.X(v), G.Y(v) · axis(ctx,G,t,t0,{xl,yl,xt,yt,grid,arrow,xOnly,yOnly}) · limit(ctx,G,v,t,t0,label) dashed · bar(ctx,x,y,w,h,u,{m:DATA.you|machine|mute|…Ink,fray,t})
//           dot(ctx,x,y,r,u,{m,ring,glowA}) · trend(ctx,pts,u,{col,w}) · share(ctx,x,y,size,n,of,u,{m}) n of 100 tiles · num(ctx,v,x,y,{size,pre,post,dec,align}) · count(ctx,t,t0,dur,a,b,x,y,{…num})
// CAMERA    cam(ctx,[cx,cy,z,r],fn) · camMix(a,b,u) between two cameras without a lurch · match(ctx,u,QA,QB,drawA,drawB,{ease,open,edge,clip}) carrier: a rect or parallelogram of A IS one of B
//           CONTRACT.page101 = { x, y, w, h }: where the blank page lies when 1.01 takes over from the hook
// ============================================================================================================================
export * from './f118_kit/core.mjs';
export * from './f118_kit/people.mjs';
export * from './f118_kit/hands.mjs';
export * from './f118_kit/props.mjs';
export * from './f118_kit/world.mjs';
export * from './f118_kit/chart.mjs';
