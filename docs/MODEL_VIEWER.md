# Explore the model

The standalone viewer loads the project's CAD assembly in a browser. It supports orbit, pan, zoom and fixed views of the feeder, gates and robot arm.

[Open the hosted model](https://ebergovin-ui.github.io/berets-robotic-apple-sorter/demo/). The same viewer can be run locally:

From the repository root:

```bash
python tools/serve_model.py
```

Open **http://127.0.0.1:8942/demo/**. Stop the local server with Ctrl+C. On systems where Python is named `python3`, use that command instead. Python 3.9+ is required.

No pip packages, login, ROS or Raspberry Pi connection are needed. The server listens only on localhost and serves the demo, CAD and public media. It has no machine-control endpoints.

The viewer uses the existing GLB assets in `software/flask_app/static/digital_twin/models/`. `demo/vendor/three-viewer.bundle.js` contains Three.js, OrbitControls and GLTFLoader extracted from the existing bundled viewer. To rebuild that engine file:

```bash
python tools/build_model_demo.py
```

The `demo/`, CAD model folder and linked `media/` files can also be served by a static web host, preserving their relative paths. Opening `index.html` directly with `file://` will not work because browsers restrict local model loading.

This is a display-only model, not the ROS operator interface or a physics simulator. The [full-cycle video](../media/berets-full-cycle.mp4) shows the animated sequence.
