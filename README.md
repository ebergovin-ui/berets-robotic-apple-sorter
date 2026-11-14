# BERETS

An apple sorter with computer vision, a robot arm and automatic tray replacement.

I developed BERETS with A. G. Perets at the National Children's Technopark in Belarus. The project brings together the mechanical assembly, vision software, Raspberry Pi control and a browser interface.

[Описание и инструкция на русском](README.ru.md)

## Full tray-replacement cycle

![Complete tray-replacement cycle recorded directly from the local BERETS viewer](media/berets-digital-twin.gif)

The arm removes the full tray, moves it to the colour stack, picks up an empty tray and returns it to the sorting station. This is a direct recording of the project's CAD viewer, with the complete route shown from start to finish.

[Full-resolution animation - MP4](media/berets-full-cycle.mp4) · [How the recording was made](docs/DEMONSTRATIONS.md)

## Computer vision

![Red and green apples detected by the installed overhead camera](media/berets-overhead-camera-detection.png)

This screenshot comes from the project report. It shows the camera mounted above the conveyor, with red and green apple detections and the sorting zones drawn in the operator interface.

![Actual predictions from the trained apple-colour model on recorded footage](media/berets-detection-example.gif)

The model has three classes: **green**, **red** and **yellow**. This example runs `apple_sorting_v3_best.pt` on the recorded sorting video, using a confidence threshold of 0.65. The boxes and scores are the model's actual output. It is an offline replay, rather than a recording of live inference on the Raspberry Pi.

[Detection video - MP4](media/berets-detection-example.mp4) · [Red and green example](media/berets-detection-red-green.jpg) · [Red and yellow example](media/berets-detection-red-yellow.jpg) · [Frame results and model fingerprint](media/detection-example.json)

## Physical prototype

![The real conveyor and gates sorting apples](media/berets-sorting-demo.gif)

The mechanism was modelled in Fusion 360 and assembled using 3D-printed parts, a conveyor, sorting gates and a four-axis arm on a linear rail.

[Full physical sorting recording - MP4](media/berets-physical-sorting.mp4)

## How the system works

1. The feeder releases apples onto the conveyor.
2. The camera and YOLO model identify their colour. Tracking helps avoid counting the same detection twice.
3. Gates guide each apple into the corresponding tray.
4. When the configured count is reached, feeding stops while the robot replaces the tray.
5. Once the replacement is in place and the forks are clear, sorting resumes.

The demonstration uses two apples per tray. Tray sensors detect whether a container is present; they do not count apples. The system classifies visible colour, not variety or internal quality.

## Main components

| Component | Role |
| --- | --- |
| Raspberry Pi and Python | Machine control and operator interface |
| OpenCV and YOLO | Camera processing and colour detection |
| Conveyor, feeder and three gates | Feed apples and separate colour groups |
| Four-axis arm and 347 mm rail | Move full and empty trays |
| Sensors and saved waypoints | Confirm tray presence and execute handling routes |
| Flask and Three.js | Browser controls and 3D visualisation |

![Operator dashboard](media/berets-dashboard.png)

## Code and documentation

| Folder | Contents |
| --- | --- |
| `software/flask_app/` | Operator interface and machine control |
| `software/apple_sorting/` | Camera and vision utilities |
| `docs/` | Architecture, hardware, setup and demonstration notes |
| `tools/` | Local recording utility for the CAD viewer |
| `media/` | Animations, physical footage and detection examples |

[Architecture](docs/ARCHITECTURE.md) · [Hardware](docs/HARDWARE.md) · [Safe setup](docs/SAFE_START.md) · [Development notes](docs/ROADMAP.md)

This repository contains **BERETS Classic**. Separate development work uses Ubuntu, ROS 2 and Gazebo; those sources are not included here. The browser animation illustrates the mechanism and is not a Gazebo physics test. The videos are demonstrations, not accuracy, throughput or reliability benchmarks.

Real actuators are disabled in the public configuration. Follow the [setup instructions](README.ru.md#безопасный-локальный-запуск). Model weights, training data, accounts, secrets and calibrated machine routes are not included.

## Authors

**Yahor Biarhovin** (Берговин Егор Владимирович; [ebergovin-ui](https://github.com/ebergovin-ui)) and **A. G. Perets** (Перец Алексей Геннадьевич).

Supervisors: A. M. Ocheretniy and S. S. Prokhorovich, National Children's Technopark.

Rights to the original code, documentation and models remain with their authors. No open-source or commercial licence has been granted for BERETS. Redistribution, commercial use and derivative products require separate written permission. Third-party components keep their own licences; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
