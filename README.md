# BERETS

BERETS sorts red, green and yellow apples using YOLO and OpenCV on a Raspberry Pi 5. A rotary feeder supplies a conveyor; servo-driven gates direct apples into trays. A four-axis robot arm on a linear rail replaces full trays with empty ones.

[Русская версия](README.ru.md) · [Interactive 3D model](https://ebergovin-ui.github.io/berets-robotic-apple-sorter/demo/)

## Components

| Component | Hardware / software |
| --- | --- |
| Controller | Raspberry Pi 5, Python |
| Computer vision | Logitech C270, YOLO, OpenCV |
| Servos | Hiwonder LX-224HV; Hiwonder HTD-45H on the shoulder; UART bus |
| Linear axis | NEMA 17 stepper, TMC2209 driver |
| Mechanisms | Rotary feeder, conveyor, three sorting gates, robot arm and tray stacks |
| Web interface | Flask, JavaScript, Three.js |
| V2 development | Ubuntu, ROS 2 Jazzy, ros2_control, Gazebo Harmonic |
| Design | Fusion 360, 3D-printed parts |

Published code: [Classic control software](software/flask_app/) and [vision utilities](software/apple_sorting/). The [ROS 2 implementation](docs/ROS2.md) is a separate workspace, not included here.

## Sorting and tray replacement

<a href="https://ebergovin-ui.github.io/berets-robotic-apple-sorter/media/berets-full-cycle.mp4"><img src="media/berets-digital-twin.gif" width="1000" alt="Full sorting and tray replacement cycle — CAD animation"></a>

[Full video](https://ebergovin-ui.github.io/berets-robotic-apple-sorter/media/berets-full-cycle.mp4) · CAD animation, separate from the physical footage below.

## Computer vision

![Detections and sorting zones from the installed overhead camera](media/berets-overhead-camera-detection.png)

![YOLO predictions on recorded prototype footage](media/berets-detection-example.gif)

[Detection video](media/berets-detection-example.mp4) · [Prediction data](media/detection-example.json). Model weights and training data are not included.

## Physical prototype

![The physical conveyor sorting apples](media/berets-sorting-demo.gif)

[Physical sorting video](media/berets-physical-sorting.mp4)

## Authors

Yahor Biarhovin ([ebergovin-ui](https://github.com/ebergovin-ui)) and A. G. Perets. Supervisors: A. M. Ocheretniy and S. S. Prokhorovich, National Children's Technopark.

Rights to the original code and models remain with their authors. [Third-party licences](THIRD_PARTY_NOTICES.md).
