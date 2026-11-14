# Demonstration recordings

## Complete tray cycle

The animation in the README was recorded directly from the original CAD viewer in `software/flask_app/static/digital_twin/`. It uses the viewer's existing calculated route and container actions. The capture utility changes the camera, disables atmospheric fog, adds English captions and preserves the render buffer for recording. It does not change the trajectory poses, attach hardware or call the machine-control API.

The sequence starts with two green apples in a tray, moves that tray to the filled stack, picks up the next empty tray, installs it at the station and returns to standby. The final recorded state contains one filled green tray, a replacement tray at the green station and five trays left in the empty stack.

To make another recording:

```bash
python tools/record_demo.py
```

Open `http://127.0.0.1:8941/presentation`, wait for the models to load and press **Record full cycle**. The browser records its WebGL canvas and writes the WebM recording, a PNG and a state manifest to the local `recordings/` folder. The server binds only to the local computer. Python's standard library is sufficient for this utility.

The published recording uses the viewer's 125% animation-speed setting. Playback is not a measurement of the physical machine's cycle time. The browser viewer is not a Gazebo physics simulation.

## Detection example

The detection clip contains actual offline predictions from the project's `apple_sorting_v3_best.pt` checkpoint, run on a five-second excerpt of the published physical sorting recording. Input frames were sampled at 8 fps and processed at an inference size of 640, with a confidence threshold of 0.65. All predictions from those frames were retained; frames with missed detections were also retained.

The model's class mapping is `0: green`, `1: red`, `2: yellow`. The model fingerprint, source timestamps and boxes are recorded in `media/detection-example.json`. Weights and training images are not included in this repository.

The clip demonstrates inference on recorded footage. It does not establish validation accuracy, Raspberry Pi inference speed or behaviour under other camera angles and lighting. The two still examples show additional genuine predictions from the same recording.

## Physical video

The physical sorting video is the original 66.68-second demonstration. Its video stream was retained; audio and container metadata were removed for the public copy. The README's physical GIF is a short excerpt at normal playback speed.

## Installed-camera screenshot

`media/berets-overhead-camera-detection.png` is an unchanged screenshot extracted from the project report. It shows the fixed camera above the conveyor, detections of red and green apples, and the calibrated sorting-zone overlay. The boxes and scores were already present in the source image.

This is a historical screenshot, not a fresh live camera capture or a benchmark. It is separate from the offline inference clip described above; the exact checkpoint used for the screenshot has not been established. Extraction details and the image fingerprint are in `media/overhead-camera-example.json`.
