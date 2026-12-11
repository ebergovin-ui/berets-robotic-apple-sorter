# Demonstration recordings

## Full sorting and tray-replacement cycle

The README animation is a direct WebGL canvas recording from the V2 CAD viewer. The scenario loads four apples into an opaque hopper, feeds red → yellow → green → red, and replaces the red tray at full-stack level 1 using empty-stack level 6. All four fruit objects are present from the initial pour; the same objects continue through feeding and sorting.

The arm waits in HOME during sorting, then makes a smooth approach to the first saved pose. The recording then uses the project's unchanged 29-point visual arm route and timings. The camera moves between front and side views. The fruit paths use CAD constraints for the hopper, returning claw and sorting gates; belt traction and a bounded chute/fall continuation complete the display. Fruit is not moved sideways before gate contact.

The full MP4 is 1920×1080, 30 fps and approximately 87.6 seconds. The GIF is a lower-resolution preview of the same complete sequence. The red tray ends in the filled stack with two apples; an empty tray replaces it, and five trays remain in the empty stack.

This is a contact-driven 3D illustration, not a calibrated rigid-body simulation, Gazebo capture or hardware recording. ROS, Gazebo, live camera and physical actuators were not running for the capture. The public manifest in `media/full-cycle-capture.json` records the scenario and video fingerprint without publishing private route data.

For an interactive view, run `python tools/serve_model.py`; see [MODEL_VIEWER.md](MODEL_VIEWER.md). The earlier Classic recording tool remains in `tools/record_demo.py`, but it does not generate this V2 film.

## Detection example

The detection clip contains actual offline predictions from the project's `apple_sorting_v3_best.pt` checkpoint, run on a five-second excerpt of the published physical sorting recording. Input frames were sampled at 8 fps and processed at an inference size of 640, with a confidence threshold of 0.65. All predictions from those frames were retained; frames with missed detections were also retained.

The model's class mapping is `0: green`, `1: red`, `2: yellow`. The model fingerprint, source timestamps and boxes are recorded in `media/detection-example.json`. Weights and training images are not included in this repository.

The clip demonstrates inference on recorded footage. It does not establish validation accuracy, Raspberry Pi inference speed or behaviour under other camera angles and lighting. The two still examples show additional genuine predictions from the same recording.

## Physical video

The physical sorting video is the original 66.68-second demonstration. Its video stream was retained; audio and container metadata were removed for the public copy. The README's physical GIF contains the complete 66.68-second recording at reduced resolution and frame rate, so it plays on the page without a click; the MP4 keeps the original quality.

## 100 Ideas for Belarus submission recordings

Two separate recordings were produced for the "100 Ideas for Belarus" submission and are published here.

`media/berets-3d-simulation.mp4` is a rendered 3D animation of the complete sorting cycle: 87.60 seconds, 1280×720, 30 fps, no audio. The camera orbits the bench while apples are fed and routed into the red, green and yellow channels, and the arm replaces a full container. The README GIF contains the complete recording at 480 px and 8 fps, cropped to the bench so the arm and the three channels stay legible; the crop removes only empty background, not content.

`media/berets-prototype-run.mp4` is real footage of the physical V2 bench: 83.64 seconds, 854×480, 25 fps, with sound. It starts on the laptop screen running the 3D digital twin, then moves to the bench itself — rotary feeder, conveyor, emergency stop and sorting gates. The README GIF contains the complete recording at 420 px and 7 fps. No frames were removed, so the playback order matches the original capture.

Both GIFs are the full videos, not excerpts: they start on the first frame of the capture and loop on the page. Clicking one opens the MP4 at original resolution.

## Installed-camera screenshot

`media/berets-overhead-camera-detection.png` is an unchanged screenshot extracted from the project report. It shows the fixed camera above the conveyor, detections of red and green apples, and the calibrated sorting-zone overlay. The boxes and scores were already present in the source image.

This is a historical screenshot, not a fresh live camera capture or a benchmark. It is separate from the offline inference clip described above; the exact checkpoint used for the screenshot has not been established. Extraction details and the image fingerprint are in `media/overhead-camera-example.json`.
