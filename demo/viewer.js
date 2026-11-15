/* A read-only assembly viewer. No machine-control API or calibrated routes. */
(async () => {
  'use strict';
  const T = window.BERETS3D, canvas = document.querySelector('#scene');
  const status = document.querySelector('#status');
  try {
    const renderer = new T.WebGLRenderer({canvas, antialias:true, powerPreference:'high-performance'});
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    renderer.outputColorSpace = T.SRGBColorSpace;
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    const scene = new T.Scene(); scene.background = new T.Color(0x17191d);
    const camera = new T.PerspectiveCamera(42, 1, 1, 5000); camera.up.set(0,0,1);
    const controls = new T.OrbitControls(camera,canvas);
    controls.enableDamping = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    controls.dampingFactor = .07; controls.minDistance=180;controls.maxDistance=2600;
    scene.add(new T.AmbientLight(0xffffff,.85));
    scene.add(new T.HemisphereLight(0xe8f6ff,0x6c6458,1.65));
    const key = new T.DirectionalLight(0xffffff,2.4); key.position.set(450,-500,1050);scene.add(key);
    const fill = new T.DirectionalLight(0xffd780,.75);fill.position.set(-600,900,500);scene.add(fill);
    const grid=new T.GridHelper(1800,36,0x535b61,0x30363b);grid.rotation.x=Math.PI/2;grid.position.z=-1;scene.add(grid);
    const base='../software/flask_app/static/digital_twin/models/';
    const response=await fetch(base+'manifest.json'); if(!response.ok)throw Error('Model manifest: HTTP '+response.status);
    const manifest=await response.json(), loader=new T.GLTFLoader();
    function material(object,color){object.traverse(child=>{if(child.isMesh){child.geometry.computeVertexNormals();child.material=new T.MeshLambertMaterial({color,emissive:color,emissiveIntensity:.12,side:T.DoubleSide});}});}
    async function model(spec){const gltf=await loader.loadAsync(base+spec.file);material(gltf.scene,spec.color);return gltf.scene;}
    async function parts(spec,parent){await Promise.all(Object.values(spec).map(async s=>parent.add(await model(s))));}
    const fixed=new T.Group(),carriage=new T.Group();scene.add(fixed,carriage);
    await Promise.all([parts(manifest.scene.parts,fixed),parts(manifest.scene.carriage_parts,carriage)]);
    const arm=new T.Group();arm.matrixAutoUpdate=false;arm.matrix.set(...manifest.arm.assembly_from_arm_local.flat());carriage.add(arm);
    const vector=a=>new T.Vector3(...a),groups=manifest.arm.groups;
    const fixedArm=new T.Group();await parts(groups.arm_fixed.parts,fixedArm);arm.add(fixedArm);
    let parent=arm,parentPivot=new T.Vector3();
    for(const id of ['1','10','11','16']){
      const pivot=vector(manifest.arm.pivots[id]),joint=new T.Group(),mesh=new T.Group();
      await parts(groups['joint_'+id].parts,mesh);
      joint.position.copy(pivot).sub(parentPivot);mesh.position.copy(pivot).multiplyScalar(-1);
      joint.add(mesh);parent.add(joint);parent=joint;parentPivot=pivot;
    }
    const tool=await model(manifest.scene.tool);tool.position.copy(parentPivot).multiplyScalar(-1);parent.add(tool);
    const tray=await model({...manifest.scene.container,color:'#edf1f2'}),center=new T.Box3().setFromObject(tray).getCenter(new T.Vector3());
    tray.position.copy(center).multiplyScalar(-1);const template=new T.Group();template.add(tray);
    function addTray(x,y,z,color,angle=0){const instance=template.clone(true);material(instance,color);instance.position.set(x,y,z);instance.rotation.z=angle;scene.add(instance);}
    [259.143958,413.014958,566.885958].forEach(x=>addTray(x,256.046995,61.031901,'#edf1f2'));
    for(let i=0;i<6;i++)addTray(-148.479042,626.507995,61.031901+i*93,i===5?'#2f6fff':'#81d66d',-Math.PI/2);
    const views={overview:[[1050,-1300,1600],[220,270,330]],feeder:[[550,-600,800],[100,90,180]],arm:[[1050,-50,850],[410,470,310]],top:[[220,300,1900],[220,300,200]]};
    function setView(name){const v=views[name];camera.position.fromArray(v[0]);controls.target.fromArray(v[1]);camera.lookAt(controls.target);controls.update();document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===name)));}
    document.querySelectorAll('[data-view]').forEach(button=>button.addEventListener('click',()=>setView(button.dataset.view)));
    document.querySelector('#reset').addEventListener('click',()=>setView('overview'));
    setView('overview');status.textContent='Model ready · Drag to explore';
    function draw(){const w=canvas.clientWidth,h=canvas.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();controls.update();renderer.render(scene,camera);requestAnimationFrame(draw);}
    requestAnimationFrame(draw);
  }catch(error){status.textContent='Could not load the model. Run python tools/serve_model.py from the repository. '+error.message;console.error(error);}
})();
