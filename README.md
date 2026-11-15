# BERETS

An apple sorter with computer vision, a single-apple feeder and automatic tray replacement. I developed it with A. G. Perets at the National Children's Technopark in Belarus.

[Русская версия](README.ru.md) · [Interactive 3D model](https://ebergovin-ui.github.io/berets-robotic-apple-sorter/demo/) · [ROS 2 version](docs/ROS2.md)

## What it does

- Feeds apples onto a conveyor with a rotary claw.
- Detects **red, green and yellow** apples using YOLO and OpenCV; tracks detections to avoid repeated counts.
- Diverts each apple into its colour tray with one of three gates.
- Pauses feeding when a tray is full. A four-axis arm on a **347 mm linear rail** moves the tray to its stack and installs an empty one.
- Provides browser controls, editable waypoints, tray inventory, event logs and a CAD view.

The demo uses two apples per tray. Presence sensors check the trays; they do not count the fruit. Classification is by visible colour, not variety or internal quality.

## Full cycle

![Apple feeding, colour sorting and automatic tray replacement](media/berets-digital-twin.gif)

Red → yellow → green → red, then replacement of the red tray. Recorded from the V2 CAD viewer, with contact-driven fruit motion and the project's saved arm animation.

[Full-resolution video · 1080p MP4](media/berets-full-cycle.mp4) · [Recording details](docs/DEMONSTRATIONS.md)

## Computer vision

![Detections from the camera mounted above the conveyor](media/berets-overhead-camera-detection.png)

The installed overhead camera supplies the sorting view. The screenshot above comes from the project report.

![Actual model predictions on recorded footage](media/berets-detection-example.gif)

These are actual predictions from the trained model on recorded footage, with a 0.65 confidence threshold. The three classes are `green`, `red` and `yellow`. Weights and training data are not included.

[Detection video](media/berets-detection-example.mp4) · [Prediction data](media/detection-example.json)

## Hardware and software

| Part | Stack |
| --- | --- |
| Controller | Raspberry Pi 5, Python |
| Vision | Logitech C270, OpenCV, YOLO |
| Mechanisms | Conveyor, feeder, three gates, four-axis arm and linear rail |
| Drives | UART bus servos; GPIO control for the conveyor, rail and sensors |
| Interface | Flask, JavaScript, Three.js |
| V2 development | Ubuntu 24.04, ROS 2 Jazzy, ros2_control, Gazebo Harmonic |
| Design and fabrication | Fusion 360, 3D-printed parts |

The separate ROS 2 implementation uses trajectory actions, joint states/TF and a sorting coordinator. This repository includes the **Classic control code**, CAD assets and the standalone viewer. The V2 ROS workspace is not included; [its architecture and scope](docs/ROS2.md) are documented here.

## Physical prototype

![The physical conveyor sorting apples](media/berets-sorting-demo.gif)

[Physical sorting video](media/berets-physical-sorting.mp4)

## Run the 3D viewer

Download or clone this repository, then run:

```bash
python tools/serve_model.py
```

Open **http://127.0.0.1:8942/demo/**. Drag to rotate, scroll to zoom, or choose a close-up. Python 3.9+ and a WebGL-capable browser are sufficient; no extra packages or ROS installation are needed.

The viewer and animation illustrate the mechanism. They are separate from the physical footage and are not Gazebo tests or performance measurements.

Classic source: [`software/flask_app/`](software/flask_app/) and [`software/apple_sorting/`](software/apple_sorting/). [Architecture](docs/ARCHITECTURE.md) · [Hardware](docs/HARDWARE.md) · [Classic setup](docs/CLASSIC_SETUP.md).

## Authors

**Yahor Biarhovin** (Берговин Егор Владимирович; [ebergovin-ui](https://github.com/ebergovin-ui)) and **A. G. Perets** (Перец Алексей Геннадьевич).

Supervisors: A. M. Ocheretniy and S. S. Prokhorovich.

Rights to the original code and models remain with their authors. No open-source licence has been granted for BERETS. Third-party components retain their licences; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
