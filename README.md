# BERETS - Robotic Apple Sorting System

[Русская версия](README.ru.md) | [Interactive 3D Model](https://ebergovin-ui.github.io/berets-robotic-apple-sorter/demo/)

![Assembled BERETS physical prototype with 4-DoF arm, linear rail, conveyor, and apple trays](media/berets-hardware-overview.jpg)

<a href="https://ebergovin-ui.github.io/berets-robotic-apple-sorter/media/berets-3d-simulation.mp4"><img src="media/berets-3d-simulation.gif" alt="Animated 3D simulation of the full sorting cycle: apples are fed, classified and routed into red, green and yellow channels while the 4-DoF arm swaps a full container"></a>

▶ **3D simulation of the full cycle (88 s, plays automatically)** — the whole video from the first frame: apples are fed and sorted into the three colour channels, then the arm replaces a full container. Click the animation to open it in full quality. [Watch the full video](https://ebergovin-ui.github.io/berets-robotic-apple-sorter/media/berets-3d-simulation.mp4)

BERETS is a physical robotic sorting bench we built from scratch on a Raspberry Pi 5. A rotary feeder drops apples onto a conveyor belt, an overhead camera classifies red, green, and yellow apples with a custom-trained YOLO model and OpenCV, and three servo gates route them into trays. When a tray fills up, a 4-DoF robot arm riding on a stepper linear rail swaps the full container for an empty one.

I designed and 3D-printed the mechanics in Fusion 360, wrote the Python control and vision stack, built a Flask + Three.js web dashboard with a live 3D digital twin, and started porting the V2 architecture to Ubuntu + ROS 2 Jazzy + Gazebo Harmonic.

## Videos

Every video in the table below plays inline on this page as an autoplaying animation, complete from its first second — click an animation to open the full-quality video.

| Video | What it shows |
| --- | --- |
| [3D simulation of the full cycle](https://ebergovin-ui.github.io/berets-robotic-apple-sorter/media/berets-3d-simulation.mp4) | The complete cycle in 3D: feeding and sorting, removing the full container, then loading an empty one |
| [Prototype running live](https://ebergovin-ui.github.io/berets-robotic-apple-sorter/media/berets-prototype-run.mp4) | The physical V2 bench working: feeder, conveyor, emergency stop and sorting gates |
| [Full CAD cycle](https://ebergovin-ui.github.io/berets-robotic-apple-sorter/media/berets-full-cycle.mp4) | Sorting and tray replacement in the CAD model with the arm on the linear rail |
| [Full physical test run](https://ebergovin-ui.github.io/berets-robotic-apple-sorter/media/berets-physical-sorting.mp4) | The conveyor and gates sorting real apples |
| [Detection video](https://ebergovin-ui.github.io/berets-robotic-apple-sorter/media/berets-detection-example.mp4) | YOLO predictions on recorded prototype footage |

## Real Hardware & Sorting in Action

![Close-up of the conveyor, sorting gates, and sorted red, green, and yellow apples](media/berets-physical-prototype.jpg)

<a href="https://ebergovin-ui.github.io/berets-robotic-apple-sorter/media/berets-prototype-run.mp4"><img src="media/berets-prototype-run.gif" alt="The physical V2 bench running live: rotary feeder, conveyor, sorting gates and the 4-DoF arm on its linear rail"></a>

<a href="https://ebergovin-ui.github.io/berets-robotic-apple-sorter/media/berets-physical-sorting.mp4"><img src="media/berets-physical-sorting.gif" alt="Physical conveyor sorting apples live"></a>

▶ **The V2 prototype running live (84 s, plays automatically)** — the whole recording from the first second: the digital twin on the laptop, then the feeder, conveyor, emergency stop and sorting gates on the bench. Click the animation to open it in full quality. [Watch the full video](https://ebergovin-ui.github.io/berets-robotic-apple-sorter/media/berets-prototype-run.mp4)

▶ **The physical test run (67 s, plays automatically)** — the conveyor and the gates sorting real apples, from the first second. Click the animation to open it in full quality. [Watch the full video](https://ebergovin-ui.github.io/berets-robotic-apple-sorter/media/berets-physical-sorting.mp4)

## Computer Vision (YOLO + OpenCV)

An overhead Logitech C270 camera watches the belt and tracks each apple through the sorting zones in real time on the Raspberry Pi 5.

![Overhead camera detections and sorting zones](media/berets-overhead-camera-detection.png)

<a href="https://ebergovin-ui.github.io/berets-robotic-apple-sorter/media/berets-detection-example.mp4"><img src="media/berets-detection-example.gif" width="640" alt="YOLO predictions on recorded prototype footage"></a>

[Detection video](https://ebergovin-ui.github.io/berets-robotic-apple-sorter/media/berets-detection-example.mp4) | [Raw prediction log (JSON)](media/detection-example.json) *(trained weights and private dataset are kept outside this public repo)*

## Web Dashboard, 3D Digital Twin & Kinematics

We built a local web UI (Flask + Three.js) to monitor the line, trigger emergency stop, inspect stack counts, and see the arm pose in 3D.

![BERETS Flask and Three.js web dashboard with live 3D digital twin](media/berets-dashboard.png)

<a href="https://ebergovin-ui.github.io/berets-robotic-apple-sorter/media/berets-full-cycle.mp4"><img src="media/berets-digital-twin.gif" alt="Full sorting and tray replacement cycle CAD animation"></a>

[Full CAD cycle video](https://ebergovin-ui.github.io/berets-robotic-apple-sorter/media/berets-full-cycle.mp4) | [Open interactive 3D model in browser](https://ebergovin-ui.github.io/berets-robotic-apple-sorter/demo/)

3D simulation of the full cycle — feeding and sorting, removing the full container, then loading an empty one: [berets-3d-simulation.mp4](https://ebergovin-ui.github.io/berets-robotic-apple-sorter/media/berets-3d-simulation.mp4)

### 4-DoF Arm Workspace & Analytical Inverse Kinematics

![3D reachable workspace cloud of the 4-DoF arm on the linear rail](media/berets-workspace-3d.png)

![Analytical inverse kinematics equations for the 4-DoF manipulator](media/berets-inverse-kinematics.png)

## Hardware & Software Stack

| Subsystem | Details |
| --- | --- |
| Main controller | Raspberry Pi 5, Python |
| Computer vision | Logitech C270, custom-trained YOLO, OpenCV |
| Manipulator servos | Hiwonder LX-224HV + HTD-45H on shoulder, UART bus |
| Linear rail | NEMA 17 stepper motor, TMC2209 driver |
| Mechanics | Rotary feeder, modular belt conveyor, 3 servo gates, 4-DoF arm, tray stacks |
| Web UI & digital twin | Flask, JavaScript, Three.js |
| V2 stack | Ubuntu Linux, ROS 2 Jazzy, `ros2_control`, Gazebo Harmonic ([notes](docs/ROS2.md)) |
| CAD & fabrication | Fusion 360, 3D-printed parts (Bambu Lab) |

Published source code: [Classic control & Flask UI](software/flask_app/) | [Apple vision utilities](software/apple_sorting/) | [Architecture & hardware docs](docs/HARDWARE.md)

## Authors

Yahor Biarhovin ([ebergovin-ui](https://github.com/ebergovin-ui)) and A. G. Perets.
Supervisors: A. M. Ocheretniy and S. S. Prokhorovich, National Children's Technopark (Minsk, Belarus).

Rights to the original code and CAD models remain with the authors. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for third-party components.
